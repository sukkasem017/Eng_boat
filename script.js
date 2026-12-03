/**
 * คู่มือการเขียน E-mail ธุรกิจ - Interactive Presentation Script
 * รองรับ Touch Swipe (iOS/Android), Keyboard Shortcuts และ Cross-OS Clipboard
 */

document.addEventListener("DOMContentLoaded", () => {
  // ==================== 1. SLIDE NAVIGATION SYSTEM ====================
  const slides = Array.from(document.querySelectorAll(".slide"));
  const dotBtns = Array.from(document.querySelectorAll(".dot-btn"));
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const slideIndicator = document.getElementById("slideIndicator");
  const progressFill = document.getElementById("progressFill");
  const progressBar = document.getElementById("progressBar");
  const viewport = document.getElementById("slidesViewport");

  let currentSlide = 0;
  const totalSlides = slides.length;

  function goToSlide(index) {
    if (index < 0 || index >= totalSlides) return;
    currentSlide = index;

    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === currentSlide);
      if (i === currentSlide) {
        slide.scrollTop = 0;
      }
    });

    dotBtns.forEach((btn, i) => {
      btn.classList.toggle("active", i === currentSlide);
    });

    prevBtn.disabled = currentSlide === 0;
    nextBtn.disabled = currentSlide === totalSlides - 1;

    const currentNum = currentSlide + 1;
    slideIndicator.textContent = `สไลด์ ${currentNum} / ${totalSlides}`;
    const percent = (currentNum / totalSlides) * 100;
    progressFill.style.width = `${percent}%`;
    progressBar.setAttribute("aria-valuenow", String(currentNum));
  }

  prevBtn.addEventListener("click", () => goToSlide(currentSlide - 1));
  nextBtn.addEventListener("click", () => goToSlide(currentSlide + 1));

  dotBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = Number(btn.dataset.slide);
      goToSlide(target);
    });
  });

  document.querySelectorAll("[data-goto]").forEach((el) => {
    el.addEventListener("click", () => {
      const target = Number(el.dataset.goto);
      goToSlide(target);
    });
  });

  const startBtn = document.getElementById("startBtn");
  if (startBtn) {
    startBtn.addEventListener("click", () => goToSlide(1));
  }

  // ==================== 2. TOUCH SWIPE (iOS & ANDROID) ====================
  let touchStartX = 0;
  let touchStartY = 0;

  viewport.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches.length === 1) {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      }
    },
    { passive: true }
  );

  viewport.addEventListener(
    "touchend",
    (e) => {
      if (e.changedTouches.length !== 1) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;

      // ปัดแนวนอนชัดเจนมากกว่าแนวตั้ง (ป้องกันการชนกับการเลื่อนอ่านหน้า)
      if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        if (dx < 0 && currentSlide < totalSlides - 1) {
          goToSlide(currentSlide + 1);
        } else if (dx > 0 && currentSlide > 0) {
          goToSlide(currentSlide - 1);
        }
      }
    },
    { passive: true }
  );

  // ==================== 3. THEME & FULLSCREEN ====================
  const themeToggle = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("bizEmailTheme");
  if (savedTheme === "dark" || savedTheme === "light") {
    document.documentElement.setAttribute("data-theme", savedTheme);
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("bizEmailTheme", next);
    showToast(next === "dark" ? "🌙 เปลี่ยนเป็นโหมดกลางคืนแล้ว" : "☀️ เปลี่ยนเป็นโหมดสว่างแล้ว");
  }

  themeToggle.addEventListener("click", toggleTheme);

  const fullscreenToggle = document.getElementById("fullscreenToggle");
  const appShell = document.getElementById("appShell");

  function toggleFullscreen() {
    const docEl = document.documentElement;
    if (!document.fullscreenElement && !document.webkitFullscreenElement) {
      if (docEl.requestFullscreen) {
        docEl.requestFullscreen().catch(() => {
          appShell.classList.toggle("theater-mode");
        });
      } else if (docEl.webkitRequestFullscreen) {
        docEl.webkitRequestFullscreen();
      } else {
        // Fallback สำหรับ iPhone Safari
        appShell.classList.toggle("theater-mode");
        showToast("📱 ขยายเต็มพื้นที่หน้าจอแล้ว");
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      } else if (document.webkitExitFullscreen) {
        document.webkitExitFullscreen();
      }
      appShell.classList.remove("theater-mode");
    }
  }

  fullscreenToggle.addEventListener("click", toggleFullscreen);

  // ปุ่มลัดคีย์บอร์ด (Laptop / Desktop / Projector)
  document.addEventListener("keydown", (e) => {
    if (["INPUT", "TEXTAREA"].includes(e.target.tagName)) return;
    if (e.key === "ArrowRight") goToSlide(currentSlide + 1);
    if (e.key === "ArrowLeft") goToSlide(currentSlide - 1);
    if (["1", "2", "3", "4", "5"].includes(e.key)) goToSlide(Number(e.key) - 1);
    if (e.key.toLowerCase() === "f") toggleFullscreen();
    if (e.key.toLowerCase() === "d") toggleTheme();
  });

  // ==================== 4. SLIDE 2: 6 INTERACTIVE STRUCTURES ====================
  const structItems = Array.from(document.querySelectorAll(".struct-item"));
  const mockupZones = Array.from(document.querySelectorAll(".mockup-zone"));
  const showAllStructBtn = document.getElementById("showAllStructBtn");
  const stepPlayBtn = document.getElementById("stepPlayBtn");
  const structureTipText = document.getElementById("structureTipText");

  const structureTips = {
    1: "<strong>1. หัวข้อ (Subject):</strong> ควรสั้นไม่เกิน 6–8 คำ และใส่คีย์เวิร์ดสำคัญ เช่น [ด่วน], [ขออนุมัติ] เพื่อให้ผู้รับจัดลำดับความสำคัญได้ทันที",
    2: "<strong>2. คำขึ้นต้น (Salutation):</strong> ใช้ 'เรียน คุณ[ชื่อ-นามสกุล]' สำหรับลูกค้าหรือผู้บริหาร และ 'สวัสดีครับ/ค่ะ คุณ[ชื่อ]' สำหรับเพื่อนร่วมงาน",
    3: "<strong>3. เกริ่นนำ (Opening):</strong> บอกเป้าหมายของอีเมลตั้งแต่อ่าน 2 บรรทัดแรก ไม่ต้องอ้อมค้อมเพื่อให้ผู้รับรู้จุดประสงค์ทันที",
    4: "<strong>4. เนื้อหา (Body):</strong> แบ่งย่อหน้าสั้นๆ 2–3 บรรทัด หรือใช้ Bullet Points พร้อมตัวหนาเน้นวัน เวลา และตัวเลขสำคัญ",
    5: "<strong>5. สิ่งที่ต้องการ (Call to Action):</strong> ระบุสิ่งที่ต้องการให้ผู้รับทำต่อ พร้อมกำหนดวันและเวลา (Deadline) ที่ชัดเจน",
    6: "<strong>6. คำลงท้าย (Sign-off):</strong> ปิดท้ายด้วยคำสุภาพ เช่น 'ขอแสดงความนับถือ' พร้อมลายเซ็นดิจิทัล (ชื่อ ตำแหน่ง เบอร์โทร)"
  };

  let currentStep = 0;

  function highlightStructure(stepNum) {
    if (stepNum === 0) {
      structItems.forEach((el) => el.classList.add("active"));
      mockupZones.forEach((el) => el.classList.add("highlighted"));
      showAllStructBtn.classList.add("active");
      structureTipText.innerHTML =
        "<strong>แสดงครบทั้ง 6 โครงสร้าง:</strong> คลิกที่ข้อ 1–6 ด้านซ้าย หรือกดปุ่ม <em>'ไล่ทีละข้อ'</em> เพื่ออธิบายทีละส่วนให้เพื่อนในห้องฟัง";
      currentStep = 0;
      return;
    }

    currentStep = stepNum;
    showAllStructBtn.classList.remove("active");

    structItems.forEach((el) => {
      el.classList.toggle("active", Number(el.dataset.step) === stepNum);
    });

    mockupZones.forEach((el) => {
      el.classList.toggle("highlighted", Number(el.dataset.zone) === stepNum);
    });

    structureTipText.innerHTML = structureTips[stepNum];
  }

  structItems.forEach((item) => {
    item.addEventListener("click", () => {
      highlightStructure(Number(item.dataset.step));
    });
  });

  mockupZones.forEach((zone) => {
    zone.addEventListener("click", () => {
      highlightStructure(Number(zone.dataset.zone));
    });
  });

  showAllStructBtn.addEventListener("click", () => highlightStructure(0));

  stepPlayBtn.addEventListener("click", () => {
    const nextStep = currentStep >= 6 ? 1 : currentStep + 1;
    highlightStructure(nextStep);
  });

  // ==================== 5. SLIDE 3: EMAIL TEMPLATES ====================
  const templatesData = {
    followup: {
      meta: "ใช้เมื่อ: ต้องการติดตามความคืบหน้าใบเสนอราคาหรืองานที่ส่งไปแล้วอย่างสุภาพ",
      blocks: [
        { tag: "1. Subject", color: "#EF4444", text: "หัวข้อ: ติดตามความคืบหน้าใบเสนอราคาโปรเจกต์ระบบจองคิวออนไลน์" },
        { tag: "2. Salutation", color: "#F59E0B", text: "เรียน คุณธนากร วิริยะกุล" },
        {
          tag: "3. Opening",
          color: "#0EA5E9",
          text: "สืบเนื่องจากอีเมลเมื่อวันที่ 1 ธันวาคม 2026 ที่ทางเราได้ส่งรายละเอียดขอบเขตงานและใบเสนอราคาไปให้นั้น"
        },
        {
          tag: "4. Body",
          color: "#10B981",
          text: "ไม่ทราบว่าทางคุณธนากรได้รับเอกสารครบถ้วนเรียบร้อยแล้วหรือไม่ครับ หากต้องการข้อมูลเพิ่มเติมหรือต้องการนัดพูดคุยรายละเอียด สามารถแจ้งวันและเวลาที่สะดวกได้เลยครับ"
        },
        {
          tag: "5. Call to Action",
          color: "#EAB308",
          text: "ทั้งนี้ ทางเรารบกวนขอทราบผลหรือข้อเสนอแนะเบื้องต้นภายในวันศุกร์ที่ 4 ธันวาคม 2026 เวลา 16.00 น. เพื่อวางแผนการดำเนินงานในขั้นต่อไป"
        },
        {
          tag: "6. Sign-off",
          color: "#6366F1",
          text: "ขอแสดงความนับถือ
นายสุขเกษม นิยมรัตน์
ฝ่ายพัฒนาธุรกิจ | โทร. 08X-XXX-XXXX"
        }
      ]
    },
    meeting: {
      meta: "ใช้เมื่อ: ต้องการเชิญประชุม ระบุวัน เวลา ช่องทาง และวาระการประชุมให้ชัดเจน",
      blocks: [
        { tag: "1. Subject", color: "#EF4444", text: "หัวข้อ: นัดประชุมหารือแนวทางการตลาด Q1/2027 - ทีมพัฒนาผลิตภัณฑ์" },
        { tag: "2. Salutation", color: "#F59E0B", text: "สวัสดีครับ คุณปิยะดา" },
        {
          tag: "3. Opening",
          color: "#0EA5E9",
          text: "ทางทีมงานขอเรียนเชิญคุณปิยะดาเข้าร่วมประชุมเพื่อหารือแนวทางการตลาดสำหรับไตรมาสที่ 1 ปี 2027 โดยมีรายละเอียดดังนี้ครับ"
        },
        {
          tag: "4. Body",
          color: "#10B981",
          text: "• วันและเวลา: วันจันทร์ที่ 7 ธันวาคม 2026 เวลา 10.00 – 11.00 น.
• ช่องทาง: Google Meet (ลิงก์แนบในปฏิทิน)
• วาระการประชุม: สรุปผลแคมเปญที่ผ่านมา และวางแผนงบประมาณปีหน้า"
        },
        {
          tag: "5. Call to Action",
          color: "#EAB308",
          text: "รบกวนกดตอบรับในคำเชิญปฏิทิน (Calendar Invite) หรือแจ้งกลับภายในวันศุกร์นี้หากไม่สะดวกในวันและเวลาดังกล่าวครับ"
        },
        {
          tag: "6. Sign-off",
          color: "#6366F1",
          text: "ขอบคุณครับ
นายสุขเกษม นิยมรัตน์
ผู้ประสานงานโครงการ | โทร. 08X-XXX-XXXX"
        }
      ]
    },
    request: {
      meta: "ใช้เมื่อ: ต้องการขอข้อมูลเอกสาร หรือขอความอนุเคราะห์จากหน่วยงานภายนอก",
      blocks: [
        { tag: "1. Subject", color: "#EF4444", text: "หัวข้อ: ขอความอนุเคราะห์ข้อมูลสำหรับจัดทำโครงการพัฒนาระบบสารสนเทศ" },
        { tag: "2. Salutation", color: "#F59E0B", text: "เรียน หัวหน้าฝ่ายเทคโนโลยีสารสนเทศ" },
        {
          tag: "3. Opening",
          color: "#0EA5E9",
          text: "ข้าพเจ้านายสุขเกษม นิยมรัตน์ นักศึกษาสาขาเทคโนโลยีสารสนเทศ กำลังดำเนินโครงการพัฒนาระบบจองคิวออนไลน์ และมีความประสงค์ขอข้อมูลประกอบการออกแบบระบบครับ"
        },
        {
          tag: "4. Body",
          color: "#10B981",
          text: "โดยขอความอนุเคราะห์ข้อมูลในหัวข้อดังต่อไปนี้:
1. ขั้นตอนการให้บริการและการจัดลำดับคิวในปัจจุบัน
2. ช่วงเวลาเปิด-ปิดทำการ และจำนวนจุดให้บริการ"
        },
        {
          tag: "5. Call to Action",
          color: "#EAB308",
          text: "หากทางหน่วยงานสะดวกให้ข้อมูล รบกวนตอบกลับอีเมลนี้ภายในวันที่ 10 ธันวาคม 2026 จักเป็นพระคุณอย่างสูงครับ"
        },
        {
          tag: "6. Sign-off",
          color: "#6366F1",
          text: "ขอแสดงความนับถือ
นายสุขเกษม นิยมรัตน์
นักศึกษาสาขาเทคโนโลยีสารสนเทศ | โทร. 08X-XXX-XXXX"
        }
      ]
    }
  };

  let activeTemplateKey = "followup";
  const templateCard = document.getElementById("templateCard");
  const templateMeta = document.getElementById("templateMeta");
  const templateContent = document.getElementById("templateContent");
  const badgeToggle = document.getElementById("badgeToggle");
  const copyTemplateBtn = document.getElementById("copyTemplateBtn");

  function renderTemplate(key) {
    activeTemplateKey = key;
    const data = templatesData[key];
    templateMeta.textContent = data.meta;

    templateContent.innerHTML = data.blocks
      .map(
        (b) => `
        <div class="tpl-block" style="--tag-color: ${b.color};">
          <span class="tpl-tag">${b.tag}</span>
          <span>${b.text.replace(/
/g, "<br>")}</span>
        </div>
      `
      )
      .join("");
  }

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderTemplate(btn.dataset.template);
    });
  });

  badgeToggle.addEventListener("change", () => {
    templateCard.classList.toggle("show-badges", badgeToggle.checked);
  });

  copyTemplateBtn.addEventListener("click", () => {
    const plainText = templatesData[activeTemplateKey].blocks.map((b) => b.text).join("

");
    copyTextCrossOS(plainText);
  });

  renderTemplate("followup");

  // ==================== 6. SLIDE 4: CHECKLIST & SEND SIMULATOR ====================
  const checkDetailsData = [
    {
      title: "ความแตกต่างระหว่าง To / CC / BCC",
      html: `
        <table class="detail-table">
          <thead>
            <tr><th>ช่อง</th><th>หน้าที่การใช้งาน</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>To</strong></td><td>ผู้รับหลักที่ต้องดำเนินการหรือตอบกลับโดยตรง</td></tr>
            <tr><td><strong>CC</strong></td><td>ผู้ที่ควรรับทราบข้อมูลร่วมกัน (ทุกคนเห็นรายชื่อกัน)</td></tr>
            <tr><td><strong>BCC</strong></td><td>ส่งหาคนจำนวนมากโดยไม่ให้เห็นอีเมลของกันและกัน (รักษาความเป็นส่วนตัว)</td></tr>
          </tbody>
        </table>
      `
    },
    {
      title: "วิธีตั้งชื่อไฟล์แนบ (Attachments) ให้ดูเป็นมืออาชีพ",
      html: `
        <div class="compare-box">
          <div class="bad-ex">❌ <strong>ไม่ควรตั้ง:</strong> <code>Document1.pdf</code>, <code>งานแก้ล่าสุด_final2.docx</code></div>
          <div class="good-ex">✅ <strong>ควรตั้ง:</strong> <code>Quotation_DentalSystem_2026.pdf</code> (บอกประเภทไฟล์ + ชื่อโปรเจกต์ + ปี)</div>
          <p style="font-size:0.9rem;color:var(--text-muted);margin-top:4px;">💡 <strong>ทริค:</strong> แนบไฟล์ก่อนพิมพ์อีเมลผู้รับ (To) เสมอ เพื่อป้องกันการเผลอกดส่งก่อนแนบไฟล์</p>
        </div>
      `
    },
    {
      title: "การปรับน้ำเสียง (Tone) ให้สุภาพและเป็นมืออาชีพ",
      html: `
        <div class="compare-box">
          <div class="bad-ex">❌ <strong>น้ำเสียงแข็งทื่อ:</strong> "ส่งไฟล์งานมาให้ด้วย ด่วน!"</div>
          <div class="good-ex">✅ <strong>น้ำเสียงสุภาพ:</strong> "รบกวนขออัปเดตไฟล์งานภายในเวลา 15.00 น. วันนี้ครับ ขอบคุณครับ"</div>
          <p style="font-size:0.9rem;color:var(--text-muted);margin-top:4px;">💡 ตรวจสอบชื่อ-นามสกุล และตำแหน่งของผู้รับให้ถูกต้อง 100% ทุกครั้ง</p>
        </div>
      `
    },
    {
      title: "หลักการเลือกใช้ Reply vs. Reply All",
      html: `
        <div class="compare-box">
          <div class="good-ex"><strong>Reply (ตอบกลับผู้ส่งคนเดียว):</strong> ใช้เมื่อต้องการตอบคำถามส่วนตัว หรือส่งข้อมูลที่เกี่ยวกับผู้ส่งเพียงคนเดียว</div>
          <div class="bad-ex" style="border-left-color:var(--orange-accent);background:rgba(245,158,11,0.1);"><strong>Reply All (ตอบกลับทุกคน):</strong> ใช้เฉพาะเมื่อข้อมูลนั้นจำเป็นต่อทุกคนในวงสนทนา (เลี่ยงการกด Reply All เพื่อพูดแค่ "รับทราบครับ")</div>
        </div>
      `
    }
  ];

  const checkCards = Array.from(document.querySelectorAll(".check-card"));
  const checkDetailCard = document.getElementById("checkDetailCard");
  const checklistCounter = document.getElementById("checklistCounter");
  const testSendBtn = document.getElementById("testSendBtn");
  const planeIcon = document.getElementById("planeIcon");
  const simHint = document.getElementById("simHint");

  function renderCheckDetail(idx) {
    checkCards.forEach((c, i) => c.classList.toggle("active-detail", i === idx));
    const item = checkDetailsData[idx];
    checkDetailCard.innerHTML = `<h3>${item.title}</h3>${item.html}`;
  }

  function updateChecklistState() {
    const checkedCount = document.querySelectorAll(".check-card.checked").length;
    checklistCounter.innerHTML = `ตรวจสอบแล้ว <strong>${checkedCount} / 4</strong> ข้อ`;

    if (checkedCount === 4) {
      testSendBtn.classList.add("ready");
      simHint.textContent = "🎉 ตรวจสอบครบทั้ง 4 ข้อแล้ว! พร้อมกดส่งอีเมลได้เลย";
    } else {
      testSendBtn.classList.remove("ready");
      simHint.textContent = `เหลืออีก ${4 - checkedCount} ข้อ — ลองติ๊กตรวจสอบให้ครบก่อนกดส่ง`;
    }
  }

  checkCards.forEach((card, idx) => {
    const boxBtn = card.querySelector(".check-box-btn");
    boxBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      card.classList.toggle("checked");
      renderCheckDetail(idx);
      updateChecklistState();
    });

    card.addEventListener("click", () => {
      renderCheckDetail(idx);
    });
  });

  testSendBtn.addEventListener("click", () => {
    const checkedCount = document.querySelectorAll(".check-card.checked").length;
    if (checkedCount < 4) {
      showToast(`⚠️ กรุณาติ๊กตรวจสอบให้ครบทั้ง 4 ข้อก่อนส่ง (ขาดอีก ${4 - checkedCount} ข้อ)`);
      return;
    }

    planeIcon.classList.remove("fly");
    void planeIcon.offsetWidth;
    planeIcon.classList.add("fly");
    showToast("✅ ส่งอีเมลสำเร็จ! ข้อมูลถูกต้องครบถ้วนสมบูรณ์");
  });

  renderCheckDetail(0);

  // ==================== 7. SLIDE 5: CLASSROOM QUIZ ====================
  const quizQuestions = [
    {
      q: "1. หากต้องส่งอีเมลประชาสัมพันธ์หาลูกค้า 50 คน โดยไม่ต้องการให้ลูกค้าเห็นอีเมลของกันและกัน ควรใส่รายชื่อในช่องใด?",
      options: ["A. ช่อง To ทั้งหมด", "B. ช่อง CC (Carbon Copy)", "C. ช่อง BCC (Blind Carbon Copy)"],
      answer: 2,
      explain: "ถูกต้อง! ช่อง BCC จะช่วยซ่อนรายชื่อผู้รับคนอื่นๆ เพื่อรักษาความเป็นส่วนตัวของข้อมูลลูกค้า"
    },
    {
      q: "2. ข้อใดคือการตั้งชื่อหัวข้ออีเมล (Subject Line) ที่เหมาะสมที่สุด?",
      options: [
        "A. สวัสดีครับ ขอสอบถามหน่อยครับ",
        "B. [ขออนุมัติ] แผนงบประมาณจัดงานสัมมนา 2026",
        "C. ด่วนมากๆๆๆ รบกวนเปิดอ่านด้วย"
      ],
      answer: 1,
      explain: "ถูกต้อง! หัวข้อที่ดีควรสั้น กระชับ (6–8 คำ) และระบุเป้าหมายชัดเจนทันที"
    },
    {
      q: "3. ข้อใดคือการตั้งชื่อไฟล์แนบ (Attachment) ที่เป็นมืออาชีพมากที่สุด?",
      options: [
        "A. Proposal_ProjectA_2026.pdf",
        "B. งานล่าสุด_แก้แล้ว_จ้า.pdf",
        "C. Untitled_123.pdf"
      ],
      answer: 0,
      explain: "ถูกต้อง! การตั้งชื่อไฟล์เป็นภาษาอังกฤษหรือระบุประเภทเอกสาร ชื่อโครงการ และปี จะช่วยให้ผู้รับค้นหาไฟล์ได้ง่าย"
    }
  ];

  let quizIndex = 0;
  const quizNum = document.getElementById("quizNum");
  const quizQuestion = document.getElementById("quizQuestion");
  const quizOptions = document.getElementById("quizOptions");
  const quizFeedback = document.getElementById("quizFeedback");
  const nextQuizBtn = document.getElementById("nextQuizBtn");

  function renderQuiz(idx) {
    const item = quizQuestions[idx];
    quizNum.textContent = String(idx + 1);
    quizQuestion.textContent = item.q;
    quizFeedback.className = "quiz-feedback";
    quizFeedback.textContent = "";

    quizOptions.innerHTML = item.options
      .map((opt, i) => `<button class="quiz-opt-btn" data-opt="${i}">${opt}</button>`)
      .join("");

    quizOptions.querySelectorAll(".quiz-opt-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosen = Number(btn.dataset.opt);
        const allBtns = quizOptions.querySelectorAll(".quiz-opt-btn");
        allBtns.forEach((b, bIdx) => {
          b.disabled = true;
          if (bIdx === item.answer) b.classList.add("correct");
          else if (bIdx === chosen) b.classList.add("wrong");
        });

        quizFeedback.textContent =
          chosen === item.answer ? `🎉 ${item.explain}` : `💡 ยังไม่ถูกครับ — ${item.explain}`;
        quizFeedback.classList.add("show");
      });
    });
  }

  nextQuizBtn.addEventListener("click", () => {
    quizIndex = (quizIndex + 1) % quizQuestions.length;
    renderQuiz(quizIndex);
  });

  renderQuiz(0);

  // ==================== 8. UTILITIES (CLIPBOARD & TOAST) ====================
  function copyTextCrossOS(text) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard
        .writeText(text)
        .then(() => showToast("📋 คัดลอกตัวอย่างอีเมลลงคลิปบอร์ดแล้ว!"))
        .catch(() => fallbackCopy(text));
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    try {
      document.execCommand("copy");
      showToast("📋 คัดลอกตัวอย่างอีเมลลงคลิปบอร์ดแล้ว!");
    } catch {
      showToast("⚠️ ไม่สามารถคัดลอกอัตโนมัติได้ กรุณากดค้างเพื่อคัดลอก");
    }
    document.body.removeChild(textarea);
  }

  let toastTimer = null;
  const toastEl = document.getElementById("toast");

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2600);
  }
});
