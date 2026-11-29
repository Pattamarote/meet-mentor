import type { Metadata } from 'next';
import Link from 'next/link';
import { BrandHero } from '@/components/ui';

export const metadata: Metadata = { title: 'คู่มือเข้าใช้งาน | Meet-Mentor' };

// หน้าคู่มือสำหรับผู้ใช้ เปิดดูได้โดยไม่ต้องเข้าสู่ระบบ (ไม่อยู่ใน matcher ของ middleware)
export default function GuidePage() {
  return (
    <main className="guide">
      <p className="small"><Link href="/login">← กลับไปหน้าเข้าสู่ระบบ</Link></p>
      <BrandHero />
      <p className="muted" style={{ textAlign: 'center', margin: 0 }}>คู่มือเข้าใช้งาน: วิธีเข้าสู่ระบบ และวิธีจอง Session กับ Mentor</p>

      <nav className="guide-toc" aria-label="สารบัญ">
        <a href="#login"><b>1</b> วิธีเข้าสู่ระบบ</a>
        <a href="#booking"><b>2</b> วิธีจอง Session</a>
        <a href="#faq"><b>?</b> ข้อควรรู้</a>
      </nav>

      <section id="login" className="guide-sec">
        <div>
          <span className="guide-eyebrow">ส่วนที่ 1</span>
          <h2>วิธีเข้าสู่ระบบ (Log in)</h2>
        </div>
        <ol className="guide-steps">
          <li>
            <h3>เปิดหน้าเข้าสู่ระบบ</h3>
            <p>เข้าเว็บไซต์ <Link href="/login">meet-mentor.vercel.app</Link> ระบบจะแสดงหน้า <span className="ui">เข้าสู่ระบบ</span> ใช้ได้ทั้งบนมือถือและคอมพิวเตอร์ ไม่ต้องสมัครสมาชิกเอง เพราะ Admin สร้างบัญชีไว้ให้แล้ว</p>
          </li>
          <li>
            <h3>กรอกรหัสพนักงาน</h3>
            <p>ใส่รหัสพนักงานของคุณ เป็นตัวเลข 5–6 หลัก</p>
            <div className="guide-mock" aria-hidden="true">
              <span className="lbl">รหัสพนักงาน (5-6 หลัก)</span>
              <span className="field">123456</span>
            </div>
          </li>
          <li>
            <h3>กรอกรหัสผ่าน = วันเดือนเกิด 4 หลัก</h3>
            <p>ใส่ <strong>วัน</strong> 2 หลัก ตามด้วย <strong>เดือน</strong> 2 หลัก ตัวอย่าง เกิดวันที่ 5 มีนาคม ให้ใส่ <strong>0503</strong></p>
            <div className="guide-mock" aria-hidden="true">
              <div className="pin">
                <span><i>0</i><small>วัน</small></span><span><i>5</i><small>วัน</small></span>
                <span><i>0</i><small>เดือน</small></span><span><i>3</i><small>เดือน</small></span>
              </div>
              <span className="lbl">เกิด 5 มีนาคม → 0503 · เกิด 28 ธันวาคม → 2812</span>
            </div>
          </li>
          <li>
            <h3>กดปุ่ม “เข้าสู่ระบบ”</h3>
            <p>เมื่อเข้าได้แล้ว ระบบจะพาไปที่หน้า <span className="ui">เลือก Mentor</span> และแสดงชื่อของคุณที่มุมบนซ้าย</p>
          </li>
        </ol>
      </section>

      <section id="booking" className="guide-sec">
        <div>
          <span className="guide-eyebrow">ส่วนที่ 2</span>
          <h2>วิธีจอง Session</h2>
        </div>
        <ol className="guide-steps">
          <li>
            <h3>เลือก Mentor</h3>
            <p>ที่เมนู <span className="ui">จอง Session</span> คลิกการ์ดของ Mentor ที่ต้องการ บนการ์ดจะบอกว่าตอนนี้ <strong>ว่างกี่ช่วง</strong> หากอยากดูทุกคนพร้อมกัน กด <span className="ui">ดูตารางทุก Mentor</span></p>
          </li>
          <li>
            <h3>เลือกวันและเวลาที่ว่างในปฏิทิน</h3>
            <p>ปฏิทินแสดงทีละเดือน กด <span className="ui">‹ เดือนก่อน</span> หรือ <span className="ui">เดือนถัดไป ›</span> เพื่อเปลี่ยนเดือน แล้ว <strong>คลิกช่องสีเขียว</strong> ซึ่งเป็นช่วงเวลาที่ยังว่าง</p>
            <div className="legend" aria-label="ความหมายของสีในปฏิทิน">
              <span className="slot available">ว่าง (คลิกเพื่อจอง)</span>
              <span className="slot booked">ถูกจองแล้ว</span>
              <span className="slot closed">ปิดการจอง</span>
              <span className="slot expired">หมดเวลา</span>
              <span className="slot booked mine">นัดของฉัน</span>
            </div>
          </li>
          <li>
            <h3>ตรวจรายละเอียด แล้วกด “ยืนยันการจอง”</h3>
            <p>ตรวจชื่อ Mentor, วันที่, เวลา และสถานที่หรือลิงก์ประชุมให้ถูกต้อง จะพิมพ์ <span className="ui">หัวข้อที่อยากปรึกษา</span> ไว้ด้วยก็ได้ (ไม่บังคับ) จากนั้นกด <span className="ui">ยืนยันการจอง</span></p>
          </li>
          <li>
            <h3>จองสำเร็จ</h3>
            <p>ระบบจะพาไปหน้า <span className="ui">รายการจองของฉัน</span> พร้อมแจ้งเลขที่การจอง นัดที่จองไว้จะอยู่ในหัวข้อ “นัดหมายที่กำลังจะมาถึง”</p>
            <div className="alert ok" aria-hidden="true" style={{ margin: 0, maxWidth: 380 }}>จองสำเร็จ เลขที่การจอง …</div>
          </li>
        </ol>
      </section>

      <section id="faq" className="guide-sec">
        <div>
          <span className="guide-eyebrow">ก่อนใช้งาน</span>
          <h2>ข้อควรรู้</h2>
        </div>
        <div className="card" style={{ margin: 0 }}>
          <h3 style={{ marginTop: 0 }}>เรื่องการเข้าสู่ระบบ</h3>
          <ul className="guide-list">
            <li>ใส่รหัสผ่านผิด <strong>5 ครั้ง</strong> บัญชีจะถูกล็อกชั่วคราว <strong>15 นาที</strong> แล้วจึงลองใหม่ได้</li>
            <li>ลืมรหัสผ่าน กดที่ <strong>“ลืมรหัสผ่าน?”</strong> ในหน้าเข้าสู่ระบบเพื่อดูช่องทางติดต่อ Admin</li>
            <li>ถ้าระบบแจ้งว่าบัญชี “รออนุมัติ” หรือ “ระงับการใช้งาน” กรุณาติดต่อ Admin</li>
          </ul>
        </div>
        <div className="card" style={{ margin: 0 }}>
          <h3 style={{ marginTop: 0 }}>เรื่องการจอง</h3>
          <ul className="guide-list">
            <li>เวลาทั้งหมดในระบบเป็น <strong>เวลาไทย</strong></li>
            <li>จองช่วงเวลาที่ทับกับนัดอื่นของตัวเองไม่ได้ แม้จะเป็นคนละ Mentor</li>
            <li>Admin อาจกำหนดจำนวนครั้งสูงสุดที่จองได้ต่อเดือน หากจองครบแล้วระบบจะแจ้งให้ทราบ</li>
            <li>ต้องการ <strong>เปลี่ยนเวลา ย้าย หรือยกเลิก</strong> นัด กรุณาติดต่อ Admin (ช่องทางติดต่ออยู่ในหน้า “รายการจองของฉัน”)</li>
            <li>ใช้งานเสร็จแล้ว กด <strong>ออกจากระบบ</strong> ที่มุมขวาบน โดยเฉพาะเมื่อใช้เครื่องร่วมกับผู้อื่น</li>
          </ul>
        </div>
      </section>

      <Link className="btn block" href="/login">ไปหน้าเข้าสู่ระบบ</Link>
    </main>
  );
}
