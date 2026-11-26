import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface CyberHero3DProps {
  onExploreClick?: () => void;
  onTerminalClick?: () => void;
}

export const CyberHero3D: React.FC<CyberHero3DProps> = ({ onExploreClick, onTerminalClick }) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Dimensions
    const width = container.clientWidth;
    const height = container.clientHeight;

    // Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x060913);
    scene.fog = new THREE.FogExp2(0x060913, 0.05);

    // Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 1.8, 4.6);
    camera.lookAt(0, 0.9, 0);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0x182438, 1.8);
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(0xaaddff, 1.2);
    mainLight.position.set(3, 5, 4);
    mainLight.castShadow = true;
    mainLight.shadow.mapSize.set(1024, 1024);
    scene.add(mainLight);

    // Glowing Neon Lights (Cyan & Green SOC vibe)
    const cyanLight = new THREE.PointLight(0x00e5ff, 3.5, 6, 1.8);
    cyanLight.position.set(0, 1.4, 0.4);
    scene.add(cyanLight);

    const greenStatusLight = new THREE.PointLight(0x00ff88, 1.5, 5, 2);
    greenStatusLight.position.set(-2, 1.2, 0);
    scene.add(greenStatusLight);

    const purpleBackLight = new THREE.PointLight(0x7928ca, 2.0, 7, 2);
    purpleBackLight.position.set(2, 1.5, -1);
    scene.add(purpleBackLight);

    // Desk Group
    const workstation = new THREE.Group();
    scene.add(workstation);

    // Floor Grid (Wireframe plane)
    const gridHelper = new THREE.GridHelper(30, 40, 0x00e5ff, 0x112238);
    gridHelper.position.y = -0.01;
    scene.add(gridHelper);

    // Desk Surface
    const deskMat = new THREE.MeshStandardMaterial({
      color: 0x0c1322,
      roughness: 0.35,
      metalness: 0.7,
    });
    const deskTop = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.08, 2.0), deskMat);
    deskTop.position.set(0, 0.8, 0);
    deskTop.castShadow = true;
    deskTop.receiveShadow = true;
    workstation.add(deskTop);

    // Desk Neon Trim
    const trimMat = new THREE.MeshBasicMaterial({ color: 0x00e5ff });
    const trimFront = new THREE.Mesh(new THREE.BoxGeometry(4.22, 0.015, 0.02), trimMat);
    trimFront.position.set(0, 0.83, 1.0);
    workstation.add(trimFront);

    // Desk Legs
    const legMat = new THREE.MeshStandardMaterial({ color: 0x070b14, roughness: 0.6, metalness: 0.8 });
    [[-1.9, -0.85], [1.9, -0.85], [-1.9, 0.85], [1.9, 0.85]].forEach(([x, z]) => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.8, 0.08), legMat);
      leg.position.set(x, 0.4, z);
      leg.castShadow = true;
      workstation.add(leg);
    });

    // -------------------------------------------------------------
    // Canvas Textures for 3 Screens (Main, Left NOC, Right SOC)
    // -------------------------------------------------------------
    const createScreenCanvas = (w: number, h: number) => {
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      return canvas;
    };

    // Main Center Screen
    const mainCanvas = createScreenCanvas(1024, 600);
    const mainCtx = mainCanvas.getContext('2d')!;
    const mainTex = new THREE.CanvasTexture(mainCanvas);
    mainTex.colorSpace = THREE.SRGBColorSpace;

    // Left Screen (NOC & Traffic)
    const leftCanvas = createScreenCanvas(512, 600);
    const leftCtx = leftCanvas.getContext('2d')!;
    const leftTex = new THREE.CanvasTexture(leftCanvas);
    leftTex.colorSpace = THREE.SRGBColorSpace;

    // Right Screen (SOC Alerts & Logs)
    const rightCanvas = createScreenCanvas(512, 600);
    const rightCtx = rightCanvas.getContext('2d')!;
    const rightTex = new THREE.CanvasTexture(rightCanvas);
    rightTex.colorSpace = THREE.SRGBColorSpace;

    // Screen Materials
    const monitorBodyMat = new THREE.MeshStandardMaterial({ color: 0x0a101d, roughness: 0.3, metalness: 0.8 });
    const standMat = new THREE.MeshStandardMaterial({ color: 0x141f33, roughness: 0.4, metalness: 0.7 });

    // Helper to build a monitor
    const createMonitor = (width: number, height: number, texture: THREE.CanvasTexture) => {
      const group = new THREE.Group();

      // Base & Stand
      const stand = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.4, 0.06), standMat);
      stand.position.y = 0.2;
      group.add(stand);

      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.28, 0.03, 24), standMat);
      base.position.y = 0.015;
      group.add(base);

      // Frame
      const frame = new THREE.Mesh(new THREE.BoxGeometry(width + 0.08, height + 0.08, 0.06), monitorBodyMat);
      frame.position.set(0, 0.2 + height / 2 + 0.05, 0);
      frame.castShadow = true;
      group.add(frame);

      // Screen Display Mesh
      const screenMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(width, height),
        new THREE.MeshBasicMaterial({ map: texture })
      );
      screenMesh.position.set(0, 0.2 + height / 2 + 0.05, 0.032);
      group.add(screenMesh);

      return group;
    };

    // 1. Center Monitor (Large ultrawide)
    const centerMonitor = createMonitor(2.1, 1.25, mainTex);
    centerMonitor.position.set(0, 0.84, -0.2);
    workstation.add(centerMonitor);

    // 2. Left Monitor (NOC Telemetry) angled inwards
    const leftMonitor = createMonitor(1.2, 1.25, leftTex);
    leftMonitor.position.set(-1.65, 0.84, 0.05);
    leftMonitor.rotation.y = Math.PI / 6.5;
    workstation.add(leftMonitor);

    // 3. Right Monitor (SOC / Incident Log) angled inwards
    const rightMonitor = createMonitor(1.2, 1.25, rightTex);
    rightMonitor.position.set(1.65, 0.84, 0.05);
    rightMonitor.rotation.y = -Math.PI / 6.5;
    workstation.add(rightMonitor);

    // Accessories: Keyboard & Mouse & Router LED rack
    const kb = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.03, 0.38), monitorBodyMat);
    kb.position.set(0, 0.85, 0.45);
    workstation.add(kb);

    const mouse = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.04, 0.2), monitorBodyMat);
    mouse.position.set(0.85, 0.85, 0.45);
    workstation.add(mouse);

    // MikroTik / Switch Rack on Desk corner
    const rackBox = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.25, 0.45), monitorBodyMat);
    rackBox.position.set(-1.45, 0.95, -0.6);
    workstation.add(rackBox);

    // Flashing LEDs on Router
    const ledMatGreen = new THREE.MeshBasicMaterial({ color: 0x00ff88 });
    for (let i = 0; i < 6; i++) {
      const led = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.02, 0.01), ledMatGreen);
      led.position.set(-1.7 + i * 0.06, 0.98, -0.37);
      workstation.add(led);
    }

    // Floating Cyber Particles
    const particleCount = 200;
    const particleGeo = new THREE.BufferGeometry();
    const particlePos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePos[i] = (Math.random() - 0.5) * 12;
      particlePos[i + 1] = Math.random() * 4;
      particlePos[i + 2] = (Math.random() - 0.5) * 8;
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePos, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x00e5ff,
      size: 0.02,
      transparent: true,
      opacity: 0.45
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // -------------------------------------------------------------
    // Screen Drawing Animation Logic
    // -------------------------------------------------------------
    let animTime = 0;
    const historyData: number[] = Array.from({ length: 28 }, () => Math.random() * 40 + 20);

    const drawMainScreen = (time: number) => {
      const w = 1024;
      const h = 600;

      // Dark background with gradient
      const bg = mainCtx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#07101e');
      bg.addColorStop(1, '#03060c');
      mainCtx.fillStyle = bg;
      mainCtx.fillRect(0, 0, w, h);

      // Grid Lines
      mainCtx.strokeStyle = 'rgba(0, 229, 255, 0.08)';
      mainCtx.lineWidth = 1;
      for (let x = 0; x < w; x += 40) {
        mainCtx.beginPath();
        mainCtx.moveTo(x, 0);
        mainCtx.lineTo(x, h);
        mainCtx.stroke();
      }
      for (let y = 0; y < h; y += 40) {
        mainCtx.beginPath();
        mainCtx.moveTo(0, y);
        mainCtx.lineTo(w, y);
        mainCtx.stroke();
      }

      // Top Status Bar
      mainCtx.fillStyle = 'rgba(10, 22, 38, 0.95)';
      mainCtx.fillRect(0, 0, w, 44);
      mainCtx.strokeStyle = '#00e5ff';
      mainCtx.strokeRect(0, 0, w, 44);

      mainCtx.fillStyle = '#00e5ff';
      mainCtx.font = 'bold 16px "Courier New", monospace';
      mainCtx.fillText('● ANALYST_OS // NOC & SOC OPERATIONAL WORKSTATION v3.2', 20, 28);

      mainCtx.fillStyle = '#00ff88';
      mainCtx.font = 'bold 14px "Courier New", monospace';
      mainCtx.fillText('STATUS: ONLINE [21k HOSTS OK]', w - 280, 28);

      // Title & Candidate Info
      mainCtx.fillStyle = '#ffffff';
      mainCtx.font = 'bold 30px "Segoe UI", sans-serif';
      mainCtx.fillText('VICTOR FERNANDO S. M. EVANGELISTA', 40, 110);

      mainCtx.fillStyle = '#00e5ff';
      mainCtx.font = '16px "Courier New", monospace';
      mainCtx.fillText('> ANALISTA DE SUPORTE DE REDES N1  |  TRANSIÇÃO SOC / CIBERSEGURANÇA', 40, 145);

      // Live Telemetry Box (Graphs)
      mainCtx.fillStyle = 'rgba(8, 16, 28, 0.8)';
      mainCtx.strokeStyle = 'rgba(0, 229, 255, 0.35)';
      mainCtx.lineWidth = 1.5;
      mainCtx.beginPath();
      mainCtx.roundRect(40, 175, 460, 210, 8);
      mainCtx.fill();
      mainCtx.stroke();

      mainCtx.fillStyle = '#00e5ff';
      mainCtx.font = 'bold 14px "Courier New", monospace';
      mainCtx.fillText('// TELEMETRIA DE REDE (PRTG / GRAFANA)', 60, 205);

      // Realtime Wave Graph
      mainCtx.strokeStyle = '#00ff88';
      mainCtx.lineWidth = 2.5;
      mainCtx.beginPath();
      const step = 420 / historyData.length;
      for (let i = 0; i < historyData.length; i++) {
        const val = historyData[i] + Math.sin(time * 3 + i * 0.4) * 8;
        const x = 60 + i * step;
        const y = 330 - val * 2;
        if (i === 0) mainCtx.moveTo(x, y);
        else mainCtx.lineTo(x, y);
      }
      mainCtx.stroke();

      mainCtx.fillStyle = '#8da4c4';
      mainCtx.font = '12px "Courier New", monospace';
      mainCtx.fillText('Lantência Média: 12ms | FTTH Up: 99.98% | Ativos MikroTik: 100%', 60, 365);

      // SOC Quick Logs Box
      mainCtx.fillStyle = 'rgba(8, 16, 28, 0.8)';
      mainCtx.strokeStyle = 'rgba(0, 229, 255, 0.35)';
      mainCtx.beginPath();
      mainCtx.roundRect(524, 175, 460, 210, 8);
      mainCtx.fill();
      mainCtx.stroke();

      mainCtx.fillStyle = '#00e5ff';
      mainCtx.font = 'bold 14px "Courier New", monospace';
      mainCtx.fillText('// DETECÇÃO & LOGS SOC (WAZUH / NMAP / SPLUNK)', 544, 205);

      const logs = [
        `[${new Date().toLocaleTimeString()}] INFO: PRTG probe sync completed - 0 alarms.`,
        `[${new Date().toLocaleTimeString()}] NET: IPAM pool IPv4 verified for FTTH clusters.`,
        `[${new Date().toLocaleTimeString()}] SEC: Port scan check via Nmap completed [Clean].`,
        `[${new Date().toLocaleTimeString()}] BOT: Campo-Radar online via Telegram Bot API.`
      ];
      mainCtx.font = '12px "Courier New", monospace';
      logs.forEach((log, idx) => {
        mainCtx.fillStyle = idx === 3 ? '#00ff88' : '#a0b8d5';
        mainCtx.fillText(log, 544, 245 + idx * 30);
      });

      // Bottom Bar with Action Hint
      mainCtx.fillStyle = 'rgba(10, 22, 38, 0.9)';
      mainCtx.fillRect(0, h - 50, w, 50);
      mainCtx.fillStyle = '#00e5ff';
      mainCtx.font = '13px "Courier New", monospace';
      mainCtx.fillText('> bash: ./explore_portfolio.sh --full-profile --soc-noc-n1', 40, h - 20);

      mainTex.needsUpdate = true;
    };

    const drawLeftScreen = (time: number) => {
      const w = 512;
      const h = 600;

      leftCtx.fillStyle = '#060c18';
      leftCtx.fillRect(0, 0, w, h);

      leftCtx.fillStyle = 'rgba(0, 229, 255, 0.15)';
      leftCtx.fillRect(0, 0, w, 40);
      leftCtx.fillStyle = '#00e5ff';
      leftCtx.font = 'bold 15px "Courier New", monospace';
      leftCtx.fillText('NOC METRICS // ITS BRASIL', 20, 26);

      // Metric Cards
      const metrics = [
        { label: 'CLIENTES ATENDIDOS', val: '21.000+', color: '#00ff88' },
        { label: 'MÉDIA CHAMADOS/DIA', val: '~25 N1', color: '#00e5ff' },
        { label: 'EQUIPAMENTOS', val: 'MikroTik / Raisecom', color: '#ffb703' },
        { label: 'FERRAMENTAS', val: 'PRTG / Grafana / IPAM', color: '#00ff88' },
      ];

      metrics.forEach((m, i) => {
        const y = 65 + i * 110;
        leftCtx.fillStyle = 'rgba(10, 20, 36, 0.7)';
        leftCtx.strokeStyle = 'rgba(0, 229, 255, 0.25)';
        leftCtx.strokeRect(20, y, w - 40, 95);
        leftCtx.fillRect(20, y, w - 40, 95);

        leftCtx.fillStyle = '#7a92b2';
        leftCtx.font = '12px "Courier New", monospace';
        leftCtx.fillText(m.label, 36, y + 30);

        leftCtx.fillStyle = m.color;
        leftCtx.font = 'bold 22px "Segoe UI", sans-serif';
        leftCtx.fillText(m.val, 36, y + 68);
      });

      // Animated mini radar
      leftCtx.strokeStyle = '#00e5ff';
      leftCtx.beginPath();
      leftCtx.arc(w / 2, 530, 40, 0, Math.PI * 2);
      leftCtx.stroke();
      const sweepAngle = (time * 2) % (Math.PI * 2);
      leftCtx.beginPath();
      leftCtx.moveTo(w / 2, 530);
      leftCtx.lineTo(w / 2 + Math.cos(sweepAngle) * 40, 530 + Math.sin(sweepAngle) * 40);
      leftCtx.strokeStyle = '#00ff88';
      leftCtx.stroke();

      leftTex.needsUpdate = true;
    };

    const drawRightScreen = (_time: number) => {
      const w = 512;
      const h = 600;

      rightCtx.fillStyle = '#060c18';
      rightCtx.fillRect(0, 0, w, h);

      rightCtx.fillStyle = 'rgba(0, 255, 136, 0.15)';
      rightCtx.fillRect(0, 0, w, 40);
      rightCtx.fillStyle = '#00ff88';
      rightCtx.font = 'bold 15px "Courier New", monospace';
      rightCtx.fillText('SOC THREAT RADAR // SIEM LAB', 20, 26);

      const items = [
        { title: 'Cisco Academy', desc: 'Introdução à Cibersegurança [OK]', tag: 'CERTIFICADO' },
        { title: 'TryHackMe', desc: 'Pre-Security & Jr Pentester [Active]', tag: 'PRÁTICA' },
        { title: 'Nmap & Burp Suite', desc: 'Análise de serviços & web auditing', tag: 'SCAN' },
        { title: 'Campo-Radar', desc: 'Bot de telemetria operacional ativo', tag: 'AUTOMATION' },
        { title: 'Splunk & Wazuh', desc: 'Análise e correlação de logs', tag: 'ESTUDOS' }
      ];

      items.forEach((item, i) => {
        const y = 60 + i * 95;
        rightCtx.fillStyle = 'rgba(10, 20, 36, 0.7)';
        rightCtx.strokeStyle = 'rgba(0, 255, 136, 0.25)';
        rightCtx.strokeRect(20, y, w - 40, 80);
        rightCtx.fillRect(20, y, w - 40, 80);

        rightCtx.fillStyle = '#ffffff';
        rightCtx.font = 'bold 14px "Segoe UI", sans-serif';
        rightCtx.fillText(item.title, 35, y + 28);

        rightCtx.fillStyle = '#8fa6c5';
        rightCtx.font = '12px "Courier New", monospace';
        rightCtx.fillText(item.desc, 35, y + 54);

        rightCtx.fillStyle = '#00ff88';
        rightCtx.font = '10px "Courier New", monospace';
        rightCtx.fillText(`[${item.tag}]`, w - 120, y + 28);
      });

      rightTex.needsUpdate = true;
    };

    // -------------------------------------------------------------
    // Mouse Interaction / Parallax
    // -------------------------------------------------------------
    let mouseX = 0;
    let mouseY = 0;
    const targetRotationY = { val: 0 };
    const targetRotationX = { val: 0 };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      mouseX = x * 0.35;
      mouseY = y * 0.15;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // -------------------------------------------------------------
    // Animation Loop
    // -------------------------------------------------------------
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      animTime += delta;

      // Subtle camera parallax
      targetRotationY.val += (mouseX - targetRotationY.val) * 0.05;
      targetRotationX.val += (mouseY - targetRotationX.val) * 0.05;

      camera.position.x = Math.sin(targetRotationY.val) * 4.6;
      camera.position.z = Math.cos(targetRotationY.val) * 4.6;
      camera.position.y = 1.8 + targetRotationX.val * 0.8;
      camera.lookAt(0, 0.9, 0);

      // Slow floating dust particles
      particles.rotation.y += delta * 0.02;

      // Pulse ambient point light
      cyanLight.intensity = 3.0 + Math.sin(animTime * 2.5) * 0.6;
      greenStatusLight.intensity = 1.3 + Math.sin(animTime * 1.8) * 0.4;

      // Redraw screen canvases every 2-3 frames
      if (Math.floor(animTime * 60) % 2 === 0) {
        drawMainScreen(animTime);
        drawLeftScreen(animTime);
        drawRightScreen(animTime);
      }

      renderer.render(scene, camera);
    };

    animate();

    // Resize Handler
    const handleResize = () => {
      if (!container) return;
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <section className="relative w-full h-[620px] md:h-[720px] bg-[#060913] overflow-hidden flex flex-col justify-between border-b border-cyan-900/30">
      {/* 3D Canvas Container */}
      <div ref={mountRef} className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Top HUD Overlay */}
      <div className="relative z-10 p-4 md:p-6 flex flex-wrap items-center justify-between gap-3 pointer-events-none">
        <div className="flex items-center gap-3 bg-[#0a1222]/85 backdrop-blur-md px-4 py-2 rounded-lg border border-cyan-500/30 shadow-lg shadow-cyan-950/40 pointer-events-auto">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
          </span>
          <span className="font-mono text-xs md:text-sm text-cyan-300 font-semibold tracking-wider">
            {PORTFOLIO_DATA.personal.statusBadge}
          </span>
        </div>

        <div className="hidden sm:flex items-center gap-2 bg-[#0a1222]/85 backdrop-blur-md px-3 py-1.5 rounded-lg border border-cyan-500/20 text-xs font-mono text-slate-300 pointer-events-auto">
          <span className="text-cyan-400">OPERATIONAL NODE:</span>
          <span className="text-emerald-400 font-bold">SALVADOR/BA (FTTH ISP)</span>
        </div>
      </div>

      {/* Bottom Hero Call-to-Actions HUD */}
      <div className="relative z-10 p-6 md:p-10 bg-gradient-to-t from-[#060913] via-[#060913]/90 to-transparent flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-cyan-950/70 border border-cyan-500/40 text-cyan-300 text-xs font-mono uppercase mb-2">
            <span>🛡️ SOC // NOC // CIBERSEGURANÇA</span>
          </div>
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Victor Fernando
          </h1>
          <p className="text-slate-300 text-sm md:text-base mt-2 font-mono leading-relaxed">
            Diagnóstico de Conectividade em Alta Escala, Monitoramento de Redes (PRTG/Grafana) e
            Defesa Cibernética impulsionada por Automação e Código.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            onClick={onExploreClick}
            className="px-5 py-2.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold font-mono text-sm shadow-lg shadow-cyan-500/25 transition-all transform hover:-translate-y-0.5"
          >
            Ver Projetos & Operação ↓
          </a>
          <a
            href="#terminal"
            onClick={onTerminalClick}
            className="px-5 py-2.5 rounded-lg bg-[#0e172a] hover:bg-[#1a2942] text-cyan-300 font-mono text-sm border border-cyan-500/40 transition-all flex items-center gap-2"
          >
            <span>&gt;_</span> Terminal do Analista
          </a>
          <a
            href={PORTFOLIO_DATA.personal.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2.5 rounded-lg bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 font-mono text-sm border border-emerald-500/40 transition-all"
          >
            Falar no WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
};
