import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

// หน้าแรก = ศูนย์รวม Facility Management
// เปิดซ่อมบำรุงเมื่อ ?app=maintenance หรือสแกน QR เดิม (?system=&machine=) จะเข้า App ซ่อมบำรุงต้นฉบับทันที
const sp = new URLSearchParams(window.location.search)
const isMaintenance = sp.get('app') === 'maintenance' || (sp.has('system') && sp.has('machine'))

const cards = [
  { icon:'🛠️', title:'ซ่อมบำรุงรักษา', href:'/?app=maintenance' },
  { icon:'⚡', title:'มิเตอร์ไฟฟ้า Ball Hall', href:'/ball-hall.html' },
  { icon:'💧', title:'บันทึกมิเตอร์น้ำ ไฟ แก๊ส', href:'/meters.html' },
  { icon:'🧾', title:'จัดเก็บข้อมูลงานซ่อมบำรุง', href:'/work-orders.html' },
  { icon:'📦', title:'สต็อก / เบิกวัสดุอุปกรณ์', href:'/stock.html' },
]

function Hub(){
  return (
    <div style={{minHeight:'100vh',background:'#eef6fd',fontFamily:'system-ui,Tahoma,sans-serif',color:'#1f2f44'}}>
      <div style={{maxWidth:1100,margin:'auto',padding:'20px 16px 40px'}}>
        <header style={{background:'#101f3c',color:'#fff',borderRadius:20,padding:26,marginBottom:18}}>
          <h1 style={{margin:0,fontSize:28}}>🏢 ระบบบริหารอาคาร</h1>
          <p style={{color:'#cbd5e1',margin:'6px 0 0'}}>Facility Management · ข้อมูลจัดเก็บ Google Sheets · GitHub + Vercel</p>
        </header>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(230px,1fr))',gap:14}}>
          {cards.map(c=>(
            <a key={c.title} href={c.href} style={{background:'#fff',border:'1px solid #dbeafb',borderRadius:18,padding:20,textDecoration:'none',color:'inherit',boxShadow:'0 2px 10px rgba(15,23,42,.05)'}}>
              <div style={{fontSize:38}}>{c.icon}</div>
              <b style={{display:'block',fontSize:19,margin:'10px 0 0'}}>{c.title}</b>
            </a>
          ))}
        </div>
        <div style={{background:'#fff',borderRadius:14,padding:'14px 16px',marginTop:16,color:'#475569',fontSize:14,lineHeight:1.7}}>
          ทุกโปรแกรมใช้ Google Sheets เดิมของตัวเอง ไม่ได้แก้ไขลิงก์ /exec บันทึกน้ำ ไฟ แก๊ส ลงไฟล์ บันทึกมิเตอร์ไฟฟ้าอาคารสุพรีม แท็บ ไฟฟ้า / แก๊ส / น้ำ เดิม<br/>
          QR ซ่อมบำรุงเดิมที่สแกนแล้วมี ?system=&amp;machine= จะเปิดเข้าหน้าซ่อมบำรุงให้อัตโนมัติ
        </div>
      </div>
    </div>
  )
}

createRoot(document.getElementById('root')).render(isMaintenance ? <App/> : <Hub/>)
