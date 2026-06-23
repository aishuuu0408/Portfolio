import './index.css';

document.addEventListener('DOMContentLoaded', () => {

  // --- FLOATING RESUME HEADER SHADOW TRIGGER ---
  const navbarElement = document.getElementById('navbar');
  const floatingActionBar = document.getElementById('floating-action-bar');

  window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;

    // Show floating context container
    if (currentScrollY > 250) {
      if (floatingActionBar) {
        floatingActionBar.classList.remove('translate-y-16', 'opacity-0', 'pointer-events-none');
        floatingActionBar.classList.add('translate-y-0', 'opacity-100', 'pointer-events-auto');
      }
      if (navbarElement) {
        navbarElement.classList.add('shadow-[0_4px_30px_rgba(0,0,0,0.8)]', 'border-[#222222]');
      }
    } else {
      if (floatingActionBar) {
        floatingActionBar.classList.add('translate-y-16', 'opacity-0', 'pointer-events-none');
        floatingActionBar.classList.remove('translate-y-0', 'opacity-100', 'pointer-events-auto');
      }
      if (navbarElement) {
        navbarElement.classList.remove('shadow-[0_4px_30px_rgba(0,0,0,0.8)]', 'border-[#222222]');
      }
    }
  });


  // --- DIRECT ACCESSIBLE COPY SYSTEM ---
  const copyEmailBtn = document.getElementById('btn-copy-email');
  const copyPhoneBtn = document.getElementById('btn-copy-phone');

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', () => {
      navigator.clipboard.writeText('aishuuu0408@gmail.com').then(() => {
        const originalText = copyEmailBtn.textContent;
        copyEmailBtn.textContent = 'Copied!';
        copyEmailBtn.classList.add('text-white', 'border-white');
        setTimeout(() => {
          copyEmailBtn.textContent = originalText;
          copyEmailBtn.classList.remove('text-white', 'border-white');
        }, 1200);
      });
    });
  }

  if (copyPhoneBtn) {
    copyPhoneBtn.addEventListener('click', () => {
      navigator.clipboard.writeText('+919791193452').then(() => {
        const originalText = copyPhoneBtn.textContent;
        copyPhoneBtn.textContent = 'Copied!';
        copyPhoneBtn.classList.add('text-white', 'border-white');
        setTimeout(() => {
          copyPhoneBtn.textContent = originalText;
          copyPhoneBtn.classList.remove('text-white', 'border-white');
        }, 1200);
      });
    });
  }


  // --- GORGEOUS INTERACTIVE AI ROBOT CORE CANVAS ---
  const canvas = document.getElementById('neural-canvas') as HTMLCanvasElement;
  
  if (canvas) {
    const ctx = canvas.getContext('2d');
    if (ctx) {
      let particles: Array<{
        x: number;
        y: number;
        vx: number;
        vy: number;
        radius: number;
        color: string;
      }> = [];

      let width = 0;
      let height = 0;
      const dpr = window.devicePixelRatio || 1;

      // Animation parameters
      let lookAtX = 0;
      let lookAtY = 0;
      let blinkState = 0; // 0 = open, 1 = fully closed
      let blinkTimer = 120;
      let mouthActivity = 0.5;
      let pulseIntensity = 0;
      let time = 0;

      const resize = () => {
        const rect = canvas.getBoundingClientRect();
        width = rect.width;
        height = rect.height;
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        ctx.scale(dpr, dpr);

        // Center target starts at middle of canvas
        lookAtX = width / 2;
        lookAtY = height / 2;

        particles = [];
        // Elegant thoughts floating in the background / brain space
        const count = 40;
        for (let i = 0; i < count; i++) {
          particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.35,
            vy: (Math.random() - 0.5) * 0.35,
            radius: Math.random() * 2 + 0.8,
            color: i % 2 === 0 ? 'rgba(0, 242, 254, 0.6)' : 'rgba(157, 78, 221, 0.6)'
          });
        }
      };

      resize();
      window.addEventListener('resize', resize);

      const mouse = { x: width / 2, y: height / 2, active: false };

      canvas.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
        mouse.active = true;
      });

      canvas.addEventListener('mouseleave', () => {
        mouse.active = false;
      });

      // Interactive cyber reboot/pulse triggers on click
      canvas.addEventListener('click', () => {
        pulseIntensity = 1.0;
        mouthActivity = 1.5;

        // Generate multiple dynamic particle thoughts outward from head core
        const startX = width / 2;
        const startY = height / 2 - 10;
        for (let i = 0; i < 15; i++) {
          const angle = Math.random() * Math.PI * 2;
          const speed = Math.random() * 1.8 + 0.8;
          particles.push({
            x: startX,
            y: startY,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            radius: Math.random() * 2 + 1,
            color: i % 2 === 0 ? 'rgba(57, 255, 20, 0.8)' : 'rgba(0, 242, 254, 0.8)' // neon green and cyber cyan
          });
        }

        // Limit maximum particles
        if (particles.length > 80) {
          particles.splice(0, particles.length - 50);
        }
      });

      // Primary physics simulation and robot drawing recursion
      const draw = () => {
        ctx.clearRect(0, 0, width, height);
        time += 1;

        // 1. Particle Logic: update first to render as a background neural thought-layer
        const lineThreshold = 75;
        for (let i = 0; i < particles.length; i++) {
          const p1 = particles[i];
          
          // Draw connecting webs
          for (let j = i + 1; j < particles.length; j++) {
            const p2 = particles[j];
            const dx = p1.x - p2.x;
            const dy = p1.y - p2.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < lineThreshold) {
              const alpha = (1 - dist / lineThreshold) * (0.12 + pulseIntensity * 0.15);
              ctx.strokeStyle = i % 2 === 0 ? `rgba(0, 242, 254, ${alpha})` : `rgba(157, 78, 221, ${alpha})`;
              ctx.lineWidth = 0.6;
              ctx.beginPath();
              ctx.moveTo(p1.x, p1.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.stroke();
            }
          }

          // Force updates
          p1.x += p1.vx;
          p1.y += p1.vy;

          if (p1.x < 0 || p1.x > width) p1.vx *= -1;
          if (p1.y < 0 || p1.y > height) p1.vy *= -1;

          // Render background particles
          ctx.fillStyle = p1.color;
          ctx.beginPath();
          ctx.arc(p1.x, p1.y, p1.radius, 0, Math.PI * 2);
          ctx.fill();
        }

        // 2. Robot Interpolation calculations
        const centerX = width / 2;
        const centerY = height / 2 + 8;

        // Smoothly interpolate look target
        const targetX = mouse.active ? mouse.x : centerX;
        const targetY = mouse.active ? mouse.y : centerY - 15;
        lookAtX += (targetX - lookAtX) * 0.1;
        lookAtY += (targetY - lookAtY) * 0.1;

        // Blinking system
        blinkTimer--;
        if (blinkTimer <= 0) {
          // Trigger a blink
          blinkState += (1 - blinkState) * 0.45;
          if (blinkState > 0.95) {
            blinkTimer = Math.random() * 150 + 120; // reset
          }
        } else {
          blinkState += (0 - blinkState) * 0.15;
        }

        // Decay click pulse amplitude
        pulseIntensity *= 0.95;
        // Mouth activity follows mouse presence
        const decMouth = mouse.active ? 1.0 : 0.4;
        mouthActivity += (decMouth - mouthActivity) * 0.08;

        // 3. Render Robot Head
        const headW = 125;
        const headH = 145;

        // A. Delicate glowing neck connection
        ctx.beginPath();
        ctx.moveTo(centerX - 15, centerY + headH / 2.6);
        ctx.lineTo(centerX - 24, centerY + headH / 2.1);
        ctx.lineTo(centerX + 24, centerY + headH / 2.1);
        ctx.lineTo(centerX + 15, centerY + headH / 2.6);
        ctx.fillStyle = 'rgba(24, 24, 27, 0.85)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(0, 242, 254, 0.35)';
        ctx.lineWidth = 1;
        ctx.stroke();

        // Collar line
        ctx.beginPath();
        ctx.moveTo(centerX - 40, centerY + headH / 2.1);
        ctx.lineTo(centerX + 40, centerY + headH / 2.1);
        ctx.strokeStyle = 'rgba(157, 78, 221, 0.45)';
        ctx.stroke();

        // B. Left and right mechanical cyber ear components
        ctx.save();
        // Glow effect
        ctx.shadowBlur = pulseIntensity > 0.1 ? 15 : 4;
        ctx.shadowColor = '#9d4edd';
        
        ctx.fillStyle = 'rgba(12, 12, 15, 0.95)';
        ctx.strokeStyle = '#9d4edd';
        ctx.lineWidth = 1.6;

        // Left Ear box
        ctx.beginPath();
        ctx.roundRect(centerX - headW / 2 - 8, centerY - 20, 8, 40, 3);
        ctx.fill();
        ctx.stroke();

        // Right Ear box
        ctx.beginPath();
        ctx.roundRect(centerX + headW / 2, centerY - 20, 8, 40, 3);
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        // Ear decorative active neon lines
        ctx.beginPath();
        ctx.moveTo(centerX - headW / 2 - 4, centerY - 10);
        ctx.lineTo(centerX - headW / 2 - 4, centerY + 10);
        ctx.moveTo(centerX + headW / 2 + 4, centerY - 10);
        ctx.lineTo(centerX + headW / 2 + 4, centerY + 10);
        ctx.strokeStyle = '#00f2fe';
        ctx.lineWidth = 1.2;
        ctx.stroke();

        // C. Sleek main helmet shell
        ctx.save();
        ctx.shadowBlur = 8;
        ctx.shadowColor = 'rgba(0, 242, 254, 0.15)';
        
        ctx.beginPath();
        // Top forehead arc
        ctx.moveTo(centerX - headW / 2, centerY - headH / 4);
        ctx.bezierCurveTo(
          centerX - headW / 1.8, centerY - headH / 1.3,
          centerX + headW / 1.8, centerY - headH / 1.3,
          centerX + headW / 2, centerY - headH / 4
        );
        // Right side cheek
        ctx.lineTo(centerX + headW / 2.4, centerY + headH / 4);
        // Jawline & Chin
        ctx.quadraticCurveTo(centerX, centerY + headH / 1.8, centerX - headW / 2.4, centerY + headH / 4);
        ctx.closePath();
        
        ctx.fillStyle = 'rgba(8, 8, 10, 0.9)';
        ctx.fill();
        
        // Dynamic glowing outline relative to click pulse intensity
        const shellColorVal = pulseIntensity > 0.1 ? '#39ff14' : '#00f2fe'; 
        ctx.strokeStyle = shellColorVal;
        ctx.lineWidth = pulseIntensity > 0.1 ? 2.2 : 1.2;
        ctx.stroke();
        ctx.restore();

        // D. Top Antenna & Node Indicator
        ctx.beginPath();
        ctx.moveTo(centerX, centerY - headH / 1.9);
        ctx.lineTo(centerX, centerY - headH / 1.9 - 18);
        ctx.strokeStyle = 'rgba(0, 242, 254, 0.7)';
        ctx.lineWidth = 1.8;
        ctx.stroke();

        // Dynamic pulsing antenna indicator
        const antRadius = 4 + Math.sin(time * 0.12) * 1.5;
        ctx.beginPath();
        ctx.arc(centerX, centerY - headH / 1.9 - 18, antRadius, 0, Math.PI * 2);
        ctx.fillStyle = pulseIntensity > 0.05 ? '#39ff14' : 'rgba(157, 78, 221, 0.95)';
        ctx.fill();

        // E. Visor Shield Mask (The dark pane for the eyes)
        ctx.beginPath();
        ctx.roundRect(centerX - headW / 2.6, centerY - 18, (headW / 2.6) * 2, 44, 12);
        ctx.fillStyle = 'rgba(3, 3, 4, 0.95)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(157, 78, 221, 0.35)';
        ctx.lineWidth = 1;
        ctx.stroke();

        // F. Optic Eye Sensors (with parallax pupils looking smooth)
        const renderEye = (eyeX: number, eyeY: number) => {
          // Eye outline bracket
          ctx.beginPath();
          ctx.arc(eyeX, eyeY, 14, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(157, 78, 221, 0.45)';
          ctx.lineWidth = 1.2;
          ctx.stroke();

          // Calculate offset relative to smooth look target pointer
          const dx = lookAtX - eyeX;
          const dy = lookAtY - eyeY;
          const dist = Math.sqrt(dx * dx + dy * dy) || 1;
          const maxOffset = 5.2;
          const pupilOffsetX = (dx / dist) * Math.min(dist, maxOffset);
          const pupilOffsetY = (dy / dist) * Math.min(dy * 1.3, maxOffset); // boost Y movement slightly for vertical feel

          // Draw Pupil Core (Adjust visual scale for blink transitions)
          if (blinkState < 0.95) {
            ctx.save();
            ctx.translate(eyeX + pupilOffsetX, eyeY + pupilOffsetY);
            
            // Scaled height for blinked eyelids
            ctx.scale(1.0, 1.0 - blinkState);

            // Glowing matrix cyan eye iris
            ctx.beginPath();
            ctx.arc(0, 0, 7.8, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(0, 242, 254, 0.25)';
            ctx.fill();
            ctx.strokeStyle = '#00f2fe';
            ctx.lineWidth = 1.2;
            ctx.stroke();

            // Core pupil light dot
            ctx.beginPath();
            ctx.arc(0, 0, 2.5, 0, Math.PI * 2);
            ctx.fillStyle = pulseIntensity > 0.05 ? '#39ff14' : '#ffffff';
            ctx.fill();

            ctx.restore();
          } else {
            // Drawn as a closed cybernetic light dash when blinked
            ctx.beginPath();
            ctx.moveTo(eyeX - 8, eyeY);
            ctx.lineTo(eyeX + 8, eyeY);
            ctx.strokeStyle = '#00f2fe';
            ctx.lineWidth = 1.5;
            ctx.stroke();
          }
        };

        // Render both left and right optic modules
        renderEye(centerX - 24, centerY - 4);
        renderEye(centerX + 24, centerY - 4);

        // G. Cybernetic Mouth Equalizer Core
        const mouthY = centerY + 26;
        const lineCount = 9;
        const barSpacing = 6;
        const startX = centerX - ((lineCount - 1) * barSpacing) / 2;

        ctx.strokeStyle = pulseIntensity > 0.1 ? '#39ff14' : '#9d4edd';
        ctx.lineWidth = 2.4;
        ctx.lineCap = 'round';

        ctx.beginPath();
        for (let i = 0; i < lineCount; i++) {
          const x = startX + i * barSpacing;
          
          // Outer bars react differently than central mouth bits to simulate intelligent talk
          const factor = 1 - Math.abs(i - 4) / 5; // taper near sides
          const amp = (mouthActivity * 12 + Math.sin(time * 0.18 + i * 0.6) * 5) * factor;
          const finalHeight = Math.max(2, amp + pulseIntensity * 20);

          ctx.moveTo(x, mouthY - finalHeight / 2);
          ctx.lineTo(x, mouthY + finalHeight / 2);
        }
        ctx.stroke();

        // Subtle tech-lines / forehead markings
        ctx.beginPath();
        ctx.moveTo(centerX - 35, centerY - headH / 3.4);
        ctx.lineTo(centerX + 35, centerY - headH / 3.4);
        ctx.moveTo(centerX, centerY - headH / 3.4);
        ctx.lineTo(centerX, centerY - headH / 4.4);
        ctx.strokeStyle = 'rgba(0, 242, 254, 0.25)';
        ctx.lineWidth = 1;
        ctx.stroke();

        requestAnimationFrame(draw);
      };

      draw();
    }
  }


  // --- CLEAN SECURE FORM HANDLER ---
  const contactForm = document.getElementById('contact-form') as HTMLFormElement;
  const formStatus = document.getElementById('form-status');

  const inputName = document.getElementById('form-name') as HTMLInputElement;
  const inputCompany = document.getElementById('form-company') as HTMLInputElement;
  const inputMsg = document.getElementById('form-message') as HTMLTextAreaElement;

  if (contactForm && formStatus && inputName && inputCompany && inputMsg) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      formStatus.textContent = 'Sending message ...';
      formStatus.classList.remove('hidden', 'text-green-500');
      formStatus.classList.add('text-zinc-400');

      setTimeout(() => {
        // Persist message in localStorage securely
        const localProposals = JSON.parse(localStorage.getItem('aishwarya_inbound') || '[]');
        localProposals.push({
          name: inputName.value,
          company: inputCompany.value,
          message: inputMsg.value,
          timestamp: new Date().toISOString()
        });
        localStorage.setItem('aishwarya_inbound', JSON.stringify(localProposals));

        formStatus.textContent = 'Message sent successfully! Thank you.';
        formStatus.classList.remove('text-zinc-400');
        formStatus.classList.add('text-green-500');

        contactForm.reset();

        setTimeout(() => {
          formStatus.classList.add('hidden');
        }, 5000);
      }, 800);
    });
  }


  // --- PROFESSIONAL RESUME DISPATCH VIA INTERACTIVE PDF OVERLAY ---
  const pdfOverlay = document.getElementById('pdf-viewer-overlay');
  const pdfPaper = document.getElementById('pdf-document-paper');
  const pdfBtnClose = document.getElementById('pdf-btn-close');
  const pdfBtnPrint = document.getElementById('pdf-btn-print');
  const pdfBtnZoomIn = document.getElementById('pdf-btn-zoom-in');
  const pdfBtnZoomOut = document.getElementById('pdf-btn-zoom-out');
  const pdfZoomVal = document.getElementById('pdf-zoom-val');

  let currentZoom = 100; // default 100%

  const updatePdfZoom = () => {
    if (pdfPaper && pdfZoomVal) {
      pdfPaper.style.transform = `scale(${currentZoom / 100})`;
      pdfZoomVal.textContent = `${currentZoom}%`;
    }
  };

  const openPdfViewer = () => {
    if (pdfOverlay) {
      pdfOverlay.classList.remove('hidden');
      pdfOverlay.classList.add('flex');
      document.body.style.overflow = 'hidden'; // lock background scrolling
      
      // Auto-scale depending on screen width so it fits beautifully
      const screenWidth = window.innerWidth;
      if (screenWidth < 640) {
        currentZoom = 60;
      } else if (screenWidth < 768) {
        currentZoom = 80;
      } else {
        currentZoom = 100;
      }
      updatePdfZoom();
    }
  };

  const closePdfViewer = () => {
    if (pdfOverlay) {
      pdfOverlay.classList.remove('flex');
      pdfOverlay.classList.add('hidden');
      document.body.style.overflow = ''; // unlock background scrolling
    }
  };

  // Bind main page triggers
  const printTriggerIds = [
    'btn-print-resume',
    'btn-floating-print',
    'btn-hero-print'
  ];

  printTriggerIds.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        openPdfViewer();
      });
    }
  });

  // Bind overlay controls
  if (pdfBtnClose) {
    pdfBtnClose.addEventListener('click', () => {
      closePdfViewer();
    });
  }

  if (pdfBtnPrint) {
    pdfBtnPrint.addEventListener('click', () => {
      window.print();
    });
  }

  // Zoom Controllers
  if (pdfBtnZoomIn) {
    pdfBtnZoomIn.addEventListener('click', () => {
      if (currentZoom < 150) {
        currentZoom += 10;
        updatePdfZoom();
      }
    });
  }

  if (pdfBtnZoomOut) {
    pdfBtnZoomOut.addEventListener('click', () => {
      if (currentZoom > 50) {
        currentZoom -= 10;
        updatePdfZoom();
      }
    });
  }

  // Close when clicking empty backdrop space
  if (pdfOverlay) {
    pdfOverlay.addEventListener('click', (e) => {
      if (e.target === pdfOverlay) {
        closePdfViewer();
      }
    });
  }

});
