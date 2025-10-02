(function CF_Template() {
  console.log('Applying complete site redesign with new color scheme and typography');

  // Add Google Fonts
  const fontLink = document.createElement('link');
  fontLink.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Poppins:wght@300;400;500;600;700;800;900&display=swap';
  fontLink.rel = 'stylesheet';
  document.head.appendChild(fontLink);

  // Create comprehensive styles for complete redesign
  const styleSheet = document.createElement('style');
  styleSheet.textContent = `
    /* Global Reset and Typography */
    * {
      font-family: 'Inter', sans-serif !important;
    }
    
    /* Headings with Poppins font */
    h1, h2, h3, h4, h5, h6,
    .framer-text:has(br),
    .framer-1leurfd .framer-text,
    .framer-1q9yngz p,
    .framer-syenol p,
    .framer-b4bvwi p,
    .framer-23uru0 p,
    .framer-xnhe5c p,
    .framer-hhubu5 p,
    .framer-1xoexy7 p {
      font-family: 'Poppins', sans-serif !important;
      font-weight: 700 !important;
    }

    /* Main background gradient */
    body, .framer-bdng44 {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 25%, #f093fb 50%, #c471f5 75%, #667eea 100%) !important;
      background-size: 400% 400% !important;
      animation: gradientShift 15s ease infinite !important;
    }

    @keyframes gradientShift {
      0% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }

    /* Navigation Bar Styling */
    .framer-172odut {
      background: rgba(255, 255, 255, 0.1) !important;
      backdrop-filter: blur(20px) !important;
      border: 1px solid rgba(255, 255, 255, 0.2) !important;
      border-radius: 20px !important;
      margin: 20px !important;
      padding: 10px 20px !important;
      box-shadow: 0 8px 32px rgba(31, 38, 135, 0.37) !important;
    }

    /* Navigation Links */
    .framer-lh75zj a,
    .framer-lh75zj p,
    .framer-1168tja a,
    .framer-1168tja p {
      color: #ffffff !important;
      font-weight: 500 !important;
      font-size: 15px !important;
      text-shadow: 0 2px 4px rgba(0,0,0,0.1) !important;
      transition: all 0.3s ease !important;
    }

    .framer-lh75zj a:hover,
    .framer-1168tja a:hover {
      transform: translateY(-2px) !important;
      text-shadow: 0 4px 8px rgba(0,0,0,0.2) !important;
    }

    /* Hero Section Text */
    .framer-1leurfd h1,
    .framer-1leurfd .framer-text {
      background: linear-gradient(135deg, #ffffff 0%, #ffd6ff 100%) !important;
      -webkit-background-clip: text !important;
      -webkit-text-fill-color: transparent !important;
      background-clip: text !important;
      font-size: 72px !important;
      line-height: 1.1 !important;
      font-weight: 900 !important;
      text-shadow: none !important;
      letter-spacing: -2px !important;
    }

    /* Subheading text */
    .framer-xcx7tb p {
      color: rgba(255, 255, 255, 0.95) !important;
      font-size: 20px !important;
      line-height: 1.6 !important;
      font-weight: 400 !important;
      text-shadow: 0 2px 10px rgba(0,0,0,0.2) !important;
    }

    /* Primary CTA Buttons */
    .framer-ondgp3-container a,
    .framer-17vni2d-container a,
    .framer-1xr9nn9-container a,
    .framer-1vvek63-container a,
    .framer-1stm5v-container a,
    .framer-1bw1wtm-container a,
    [href*="signup"] {
      background: linear-gradient(135deg, #ff6b6b 0%, #ff006e 100%) !important;
      color: white !important;
      border: none !important;
      border-radius: 50px !important;
      padding: 16px 32px !important;
      font-weight: 600 !important;
      font-size: 16px !important;
      box-shadow: 0 10px 30px rgba(255, 0, 110, 0.4) !important;
      transition: all 0.3s ease !important;
      display: inline-block !important;
    }

    .framer-ondgp3-container a:hover,
    .framer-17vni2d-container a:hover,
    .framer-1xr9nn9-container a:hover,
    [href*="signup"]:hover {
      transform: translateY(-3px) scale(1.05) !important;
      box-shadow: 0 15px 40px rgba(255, 0, 110, 0.5) !important;
    }

    /* Secondary Buttons */
    [href*="strategies"] {
      background: rgba(255, 255, 255, 0.2) !important;
      color: white !important;
      border: 2px solid rgba(255, 255, 255, 0.4) !important;
      border-radius: 50px !important;
      padding: 14px 28px !important;
      font-weight: 600 !important;
      backdrop-filter: blur(10px) !important;
      transition: all 0.3s ease !important;
    }

    [href*="strategies"]:hover {
      background: rgba(255, 255, 255, 0.3) !important;
      border-color: rgba(255, 255, 255, 0.6) !important;
      transform: translateY(-2px) !important;
    }

    /* Section Headers */
    .framer-1q9yngz p,
    .framer-syenol p,
    .framer-b4bvwi p,
    .framer-23uru0 p,
    .framer-xnhe5c p,
    .framer-hhubu5 p,
    .framer-1xoexy7 p {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
      -webkit-background-clip: text !important;
      -webkit-text-fill-color: transparent !important;
      background-clip: text !important;
      font-size: 48px !important;
      font-weight: 800 !important;
    }

    /* Cards and Content Blocks */
    .framer-6NmNu,
    .framer-wVip1,
    .framer-PkIZ3,
    .framer-vAopC,
    .framer-lwj2c,
    .framer-K6Iqw {
      background: rgba(255, 255, 255, 0.95) !important;
      border-radius: 24px !important;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15) !important;
      border: 1px solid rgba(255, 255, 255, 0.3) !important;
      overflow: hidden !important;
      transition: all 0.3s ease !important;
    }

    .framer-6NmNu:hover,
    .framer-wVip1:hover,
    .framer-PkIZ3:hover {
      transform: translateY(-5px) !important;
      box-shadow: 0 25px 70px rgba(0, 0, 0, 0.2) !important;
    }

    /* Text in cards */
    .framer-1trr1c4 p,
    .framer-9yrffq p,
    .framer-mrs4f7 p,
    .framer-1gis3t7 p,
    .framer-125oct7 p,
    .framer-swcs5 p,
    .framer-grilak p,
    .framer-15sqx4k p,
    .framer-a2sk97 p {
      color: #2d3748 !important;
      font-weight: 500 !important;
    }

    /* Feature List Items */
    .framer-4ug097,
    .framer-hbmig6,
    .framer-piv0zu,
    .framer-5bbd6v {
      background: linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%) !important;
      border-radius: 16px !important;
      padding: 20px !important;
      margin: 10px 0 !important;
      border: 1px solid rgba(102, 126, 234, 0.2) !important;
      transition: all 0.3s ease !important;
    }

    .framer-4ug097:hover,
    .framer-hbmig6:hover,
    .framer-piv0zu:hover,
    .framer-5bbd6v:hover {
      background: linear-gradient(135deg, rgba(102, 126, 234, 0.2) 0%, rgba(118, 75, 162, 0.2) 100%) !important;
      transform: translateX(5px) !important;
    }

    /* Testimonial Cards */
    .framer-1m60qlj,
    .framer-6b41p4,
    .framer-sqvlp,
    .framer-12c6agq,
    .framer-1j5bpy2,
    .framer-4vcjks,
    .framer-mpfil1,
    .framer-1ntaan7,
    .framer-1cj8mqa,
    .framer-1jw96i5,
    .framer-f82jzo {
      background: rgba(255, 255, 255, 0.98) !important;
      border-radius: 20px !important;
      padding: 30px !important;
      box-shadow: 0 15px 40px rgba(0, 0, 0, 0.1) !important;
      border: 1px solid rgba(102, 126, 234, 0.1) !important;
      transition: all 0.3s ease !important;
    }

    .framer-1m60qlj:hover,
    .framer-6b41p4:hover,
    .framer-sqvlp:hover {
      transform: scale(1.02) !important;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.15) !important;
    }

    /* Images with rounded corners */
    img {
      border-radius: 12px !important;
      transition: all 0.3s ease !important;
    }

    img:hover {
      transform: scale(1.05) !important;
    }

    /* Comparison Table */
    .framer-19pd5bk,
    .framer-1pzozy9,
    .framer-1ny8xx3,
    .framer-13acwcx,
    .framer-7xfazv {
      background: rgba(255, 255, 255, 0.98) !important;
      border-radius: 16px !important;
      padding: 20px !important;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1) !important;
    }

    /* Check marks and icons */
    .svgContainer svg {
      fill: #667eea !important;
    }

    /* Step cards */
    .framer-wcmt49,
    .framer-1blqsqw,
    .framer-xpl97s {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(255, 255, 255, 0.7) 100%) !important;
      border-radius: 24px !important;
      padding: 30px !important;
      box-shadow: 0 15px 40px rgba(0, 0, 0, 0.12) !important;
      backdrop-filter: blur(10px) !important;
      border: 2px solid rgba(102, 126, 234, 0.2) !important;
      transition: all 0.3s ease !important;
    }

    .framer-wcmt49:hover,
    .framer-1blqsqw:hover,
    .framer-xpl97s:hover {
      transform: translateY(-5px) scale(1.02) !important;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.15) !important;
      border-color: rgba(102, 126, 234, 0.4) !important;
    }

    /* Footer area */
    .framer-11wukx7 {
      background: linear-gradient(135deg, rgba(0, 0, 0, 0.8) 0%, rgba(0, 0, 0, 0.6) 100%) !important;
      backdrop-filter: blur(20px) !important;
      border-radius: 30px 30px 0 0 !important;
      margin-top: 50px !important;
      padding: 50px 20px !important;
    }

    /* Animated background elements */
    .framer-bdng44::before {
      content: '';
      position: absolute;
      top: -50%;
      left: -50%;
      width: 200%;
      height: 200%;
      background: radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px);
      background-size: 50px 50px;
      animation: backgroundMove 20s linear infinite;
      pointer-events: none;
    }

    @keyframes backgroundMove {
      0% { transform: translate(0, 0); }
      100% { transform: translate(50px, 50px); }
    }

    /* Smooth scrolling */
    html {
      scroll-behavior: smooth !important;
    }

    /* Enhanced focus states */
    a:focus,
    button:focus {
      outline: 3px solid rgba(102, 126, 234, 0.5) !important;
      outline-offset: 3px !important;
    }

    /* Loading animation for dynamic content */
    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .framer-1ty1jme > div {
      animation: fadeInUp 0.8s ease-out !important;
    }
  `;
  document.head.appendChild(styleSheet);

  console.log('Complete site redesign applied successfully');

  // Emit variant rendered event
  window.CFQ = window.CFQ || [];
  window.CFQ.push({ emit: 'variantRendered' });
})();