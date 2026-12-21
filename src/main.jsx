import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

// หน้าแรก = ระบบบริหารจัดการข้อมูลอาคารสุพรีม
// เปิดซ่อมบำรุงเมื่อ ?app=maintenance หรือสแกน QR เดิม (?system=&machine=) จะเข้า App ซ่อมบำรุงต้นฉบับทันที
const sp = new URLSearchParams(window.location.search)
const isMaintenance = sp.get('app') === 'maintenance' || (sp.has('system') && sp.has('machine'))

const sections = [
  { heading:'งานซ่อมบำรุงและวัสดุ', cols:'repeat(auto-fit,minmax(260px,1fr))', cards:[
    { icon:'🔧', bg:'#fdeeda', title:'ซ่อมบำรุงรักษา', desc:'แจ้งและบันทึกงานซ่อม', href:'/?app=maintenance' },
    { icon:'🧾', bg:'#ece7fb', title:'จัดเก็บข้อมูลงานซ่อมบำรุง', desc:'ประวัติงานซ่อมบำรุง', href:'/work-orders.html' },
    { icon:'📦', bg:'#dcf2e4', title:'สต็อก / เบิกวัสดุอุปกรณ์', desc:'ดูสต็อกและเบิกของ', href:'/stock.html' },
  ]},
  { heading:'บันทึกมิเตอร์', cols:'repeat(auto-fit,minmax(320px,1fr))', cards:[
    { icon:'⚡', bg:'#fdf3c4', title:'มิเตอร์ไฟฟ้า Ball Hall', desc:'บันทึกมิเตอร์ไฟฟ้าของ Ball Hall', href:'/ball-hall.html' },
    { icon:'💧', bg:'#d9eefb', title:'บันทึกมิเตอร์น้ำ ไฟ แก๊ส', desc:'น้ำ ไฟฟ้า และแก๊ส', href:'/meters.html' },
  ]},
]

function Hub(){
  return (
    <div style={{minHeight:'100vh',background:'#e9eef7',fontFamily:'system-ui,Tahoma,sans-serif',color:'#16283f'}}>
      <header style={{background:'#0a2140',color:'#fff',padding:'34px 16px'}}>
        <div style={{maxWidth:1100,margin:'auto',display:'flex',alignItems:'center',gap:18,flexWrap:'wrap'}}>
          <img src="/supreme-icon.png" alt="ระบบบริหารจัดการข้อมูลอาคารสุพรีม" style={{width:96,height:96,objectFit:'contain',flexShrink:0}} />
          <div>
            <h1 style={{margin:0,fontSize:30}}>ระบบบริหารจัดการข้อมูลอาคารสุพรีม</h1>
            <p style={{color:'#c3d2e6',margin:'8px 0 0',fontSize:16}}>Supreme Building Data Management System</p>
          </div>
        </div>
      </header>
      <div style={{maxWidth:1100,margin:'auto',padding:'26px 16px 40px'}}>
        {sections.map(s=>(
          <div key={s.heading}>
            <h2 style={{fontSize:22,margin:'18px 0 14px'}}>{s.heading}</h2>
            <div style={{display:'grid',gridTemplateColumns:s.cols,gap:14}}>
              {s.cards.map(c=>(
                <a key={c.title} href={c.href} style={{display:'flex',alignItems:'center',gap:16,background:'#fff',border:'1px solid #dde5f0',borderRadius:16,padding:'20px 22px',textDecoration:'none',color:'inherit'}}>
                  <span style={{background:c.bg,borderRadius:14,width:58,height:58,display:'flex',alignItems:'center',justifyContent:'center',fontSize:27,flexShrink:0}}>{c.icon}</span>
                  <span>
                    <b style={{display:'block',fontSize:18}}>{c.title}</b>
                    <span style={{color:'#5b6b80',fontSize:14}}>{c.desc}</span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        ))}
        <div style={{background:'#dbe6f4',borderRadius:14,padding:'16px 20px',marginTop:26,color:'#33475f',fontSize:15,lineHeight:1.7}}>
          ทุกโปรแกรมใช้ Google Sheets เดิมของตัวเอง ไม่ได้แก้ไขลิงก์ /exec<br/>
          QR ซ่อมบำรุงเดิมที่สแกนแล้วมี ?system=&amp;machine= จะเปิดเข้าหน้าซ่อมบำรุงให้อัตโนมัติ
        </div>
      </div>
    </div>
  )
}

createRoot(document.getElementById('root')).render(isMaintenance ? <App/> : <Hub/>)
