const express = require('express');
const app = express();
const path = require('path');
const sqlite3 = require('sqlite3').verbose();
const port = 3000;

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

// SQLite
const db = new sqlite3.Database('./memo.db', (err) => {
  if (err) {
    console.error('데이터베이스 연결 오류:', err.message);
  } else {
    db.run(`CREATE TABLE IF NOT EXISTS memos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      content TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`, (err) => {
      if (err) console.error('테이블 생성 오류:', err.message);
      else if (err) console.error('데이터 확인 오류:', err.message);
    });
  }
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'main.html'));
});

// 모든 메모 조회
app.get('/api/memos', (req, res) => {
  db.all('SELECT * FROM memos ORDER BY id DESC', (err, rows) => {
    if (err) {
      console.error('메모 조회 오류:', err.message);
      return res.status(500).json({ message: '서버 오류가 발생했습니다.' });
    }
    res.json(rows);
  });
});

// 특정 메모 조회
app.get('/api/memos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  
  db.get('SELECT * FROM memos WHERE id = ?', [id], (err, row) => {
    if (err) {
      console.error('메모 조회 오류:', err.message);
      return res.status(500).json({ message: '서버 오류가 발생했습니다.' });
    }
    
    if (!row) return res.status(404).json({ message: '메모를 찾을 수 없습니다.' });
    
    res.json(row);
  });
});

// 메모 추가
app.post('/api/memos', (req, res) => {
  const { title, content } = req.body;
  
  if (!title || !content) return res.status(400).json({ message: '제목과 내용을 모두 입력해주세요.' });
  
  db.run('INSERT INTO memos (title, content) VALUES (?, ?)', 
    [title, content], function(err) {
    if (err) {
      console.error('메모 추가 오류:', err.message);
      return res.status(500).json({ message: '서버 오류가 발생했습니다.' });
    }
    
    // 추가된 메모 정보 조회
    db.get('SELECT * FROM memos WHERE id = ?', [this.lastID], (err, row) => {
      if (err) {
        console.error('메모 조회 오류:', err.message);
        return res.status(500).json({ message: '서버 오류가 발생했습니다.' });
      }
      
      res.status(201).json(row);
    });
  });
});

// 메모 수정
app.put('/api/memos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { title, content } = req.body;
  
  if (!title || !content) return res.status(400).json({ message: '제목과 내용을 모두 입력해주세요' });
  
  db.run('UPDATE memos SET title = ?, content = ? WHERE id = ?', 
    [title, content, id], function(err) {
    if (err) {
      console.error('메모 수정 오류:', err.message);
      return res.status(500).json({ message: '서버 오류가 발생했습니다' });
    }
    
    if (this.changes === 0) return res.status(404).json({ message: '메모를 찾을 수 없습니다' });
    
    // 수정된 메모 정보 조회
    db.get('SELECT * FROM memos WHERE id = ?', [id], (err, row) => {
      if (err) {
        console.error('메모 조회 오류:', err.message);
        return res.status(500).json({ message: '서버 오류가 발생했습니다' });
      }
      
      res.json(row);
    });
  });
});

// 메모 삭제
app.delete('/api/memos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  
  db.run('DELETE FROM memos WHERE id = ?', [id], function(err) {
    if (err) {
      console.error('메모 삭제 오류:', err.message);
      return res.status(500).json({ message: '서버 오류가 발생했습니다' });
    }
    
    if (this.changes === 0) return res.status(404).json({ message: '메모를 찾을 수 없습니다' });
    
    res.status(200).json({ message: '메모가 삭제되었습니다' });
  });
});

app.listen(port, () => {
  console.log(`http://localhost:${port}`);
});

// 애플리케이션 종료 시 데이터베이스 연결 닫기
process.on('SIGINT', () => {
  db.close((err) => {
    if (err) console.error('데이터베이스 연결 종료 오류:', err.message);
    process.exit(0);
  });
});