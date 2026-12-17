import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

/* ------------------------------------------------------------------ */
/* Palette                                                             */
/* ------------------------------------------------------------------ */
const COLORS = {
  platform: '#131c3a',
  ring: '#38bdf8',
  glow: [139, 92, 246],
  wood: '#a8754f',
  monitor: '#0d1426',
  accent: '#f97316', // mug, lamp
  chair: '#2563eb',
  top: '#fb7185',
  jeans: '#312e81',
  skin: '#7a4a2e',
  hair: '#17110e',
  gold: '#fbbf24',
  shoe: '#fda4af',
  leaf: '#22c55e',
}

/* ------------------------------------------------------------------ */
/* Live code screens (canvas textures)                                 */
/* ------------------------------------------------------------------ */
const T = { kw: '#e879f9', fn: '#fcd34d', str: '#6ee7b7', prop: '#7dd3fc', pun: '#94a3b8', txt: '#e2e8f0', com: '#64748b', ok: '#4ade80' }

const SNIPPETS = {
  code: {
    title: 'Dashboard.jsx',
    lines: [
      [['export default', T.kw], [' function ', T.kw], ['Dashboard', T.fn], ['() {', T.pun]],
      [['  const', T.kw], [' [sales, setSales] = ', T.txt], ['useState', T.fn], ['([])', T.pun]],
      [],
      [['  useEffect', T.fn], ['(() => {', T.pun]],
      [['    api', T.txt], ['.', T.pun], ['get', T.fn], ["('/sales')", T.str]],
      [['      .', T.pun], ['then', T.fn], ['(setSales)', T.pun]],
      [['  }, [])', T.pun]],
      [],
      [['  return', T.kw], [' <', T.pun], ['Chart', T.fn], [' data', T.prop], ['={sales} />', T.pun]],
      [['}', T.pun]],
    ],
  },
  laptop: {
    title: 'terminal',
    lines: [
      [['$ ', T.ok], ['npm run test', T.txt]],
      [['  ✓ 48 passed', T.ok]],
      [['$ ', T.ok], ['deploy --prod', T.txt]],
      [['  ✓ live', T.ok]],
    ],
  },
}

function createCodeScreen({ title, lines }, { w = 512, h = 320, size = 17, speed = 22, hold = 2.5, offset = 0 } = {}) {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 4

  const lens = lines.map((l) => l.reduce((n, [t]) => n + t.length, 0) + 1)
  const total = lens.reduce((a, b) => a + b, 0)
  const cycle = total / speed + hold
  const lh = size * 1.55
  let last = -1

  function draw(chars, showCursor) {
    ctx.fillStyle = '#0a1226'
    ctx.fillRect(0, 0, w, h)
    // title bar
    ctx.fillStyle = '#121c38'
    ctx.fillRect(0, 0, w, 30)
    ;['#ff5f57', '#febc2e', '#28c840'].forEach((c, i) => {
      ctx.fillStyle = c
      ctx.beginPath()
      ctx.arc(18 + i * 16, 15, 5, 0, Math.PI * 2)
      ctx.fill()
    })
    ctx.font = `600 13px ui-monospace, Menlo, Consolas, monospace`
    ctx.fillStyle = '#94a3b8'
    ctx.fillText(title, 76, 20)

    ctx.font = `${size}px ui-monospace, Menlo, Consolas, monospace`
    let left = chars
    let cursor = null
    lines.forEach((tokens, i) => {
      const y = 30 + 14 + lh * (i + 0.75)
      if (y > h - 6) return
      ctx.fillStyle = '#334155'
      ctx.fillText(String(i + 1).padStart(2, ' '), 10, y)
      let x = 44
      const lineStart = left
      tokens.forEach(([text, color]) => {
        const part = text.slice(0, Math.max(0, left))
        left -= text.length
        if (part) {
          ctx.fillStyle = color
          ctx.fillText(part, x, y)
          x += ctx.measureText(part).width
        }
      })
      left -= 1 // newline
      if (cursor === null && lineStart >= 0 && left < 0) cursor = { x, y }
    })
    if (!cursor) cursor = { x: 44, y: 30 + 14 + lh * (lines.length - 0.25) }
    if (showCursor) {
      ctx.fillStyle = '#7dd3fc'
      ctx.fillRect(cursor.x + 2, cursor.y - size + 3, 2.5, size)
    }
    texture.needsUpdate = true
  }

  return {
    texture,
    update(t, animate = true) {
      const chars = animate ? Math.floor((((t + offset) % cycle) / (cycle - hold)) * total) : total
      const blink = animate ? Math.floor(t * 2) % 2 : 0
      const key = Math.min(chars, total) * 2 + blink
      if (key !== last) {
        last = key
        draw(Math.min(chars, total), !blink)
      }
      return Math.min(chars, total) // characters typed so far
    },
    dispose() {
      texture.dispose()
    },
  }
}

/** Live analytics dashboard: bars and a line that keep moving. */
function createDashboardScreen({ w = 512, h = 320 } = {}) {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 4
  let last = -1
  const round = (x, y, rw, rh, r) => {
    ctx.beginPath()
    ctx.roundRect(x, y, rw, rh, r)
    ctx.fill()
  }

  function draw(t) {
    ctx.fillStyle = '#0a1226'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#121c38'
    ctx.fillRect(0, 0, w, 30)
    ;['#ff5f57', '#febc2e', '#28c840'].forEach((c, i) => {
      ctx.fillStyle = c
      ctx.beginPath()
      ctx.arc(18 + i * 16, 15, 5, 0, Math.PI * 2)
      ctx.fill()
    })
    ctx.font = '600 13px ui-monospace, Menlo, Consolas, monospace'
    ctx.fillStyle = '#94a3b8'
    ctx.fillText('analytics', 76, 20)

    // KPI tiles
    const kpis = [
      ['Users', 12480 + Math.floor(t * 7) % 500, '#38bdf8'],
      ['Revenue', 48200 + Math.floor(t * 13) % 900, '#4ade80'],
      ['Uptime', '99.9%', '#a78bfa'],
    ]
    kpis.forEach(([label, value, color], i) => {
      const x = 16 + i * 162
      ctx.fillStyle = '#111b36'
      round(x, 42, 150, 62, 10)
      ctx.fillStyle = '#64748b'
      ctx.font = '12px Inter, system-ui, sans-serif'
      ctx.fillText(label, x + 12, 62)
      ctx.fillStyle = color
      ctx.font = 'bold 22px Inter, system-ui, sans-serif'
      ctx.fillText(typeof value === 'number' ? value.toLocaleString('en-US') : value, x + 12, 92)
    })

    // Bars
    ctx.fillStyle = '#111b36'
    round(16, 116, 300, 190, 10)
    const n = 9
    for (let i = 0; i < n; i++) {
      const v = 0.35 + 0.5 * (0.5 + 0.5 * Math.sin(t * 1.4 + i * 0.8)) * (0.6 + i / n / 1.5)
      const bh = v * 140
      const grad = ctx.createLinearGradient(0, 290 - bh, 0, 290)
      grad.addColorStop(0, '#38bdf8')
      grad.addColorStop(1, '#2563eb')
      ctx.fillStyle = grad
      round(32 + i * 31, 290 - bh, 18, bh, 4)
    }

    // Line chart
    ctx.fillStyle = '#111b36'
    round(328, 116, 168, 190, 10)
    ctx.strokeStyle = '#f472b6'
    ctx.lineWidth = 3
    ctx.beginPath()
    for (let i = 0; i <= 12; i++) {
      const x = 340 + i * 12
      const y = 270 - (i * 6 + 18 * Math.sin(t * 1.1 + i * 0.7) + 20)
      if (i) ctx.lineTo(x, y)
      else ctx.moveTo(x, y)
    }
    ctx.stroke()
    ctx.fillStyle = '#e2e8f0'
    ctx.font = 'bold 14px Inter, system-ui, sans-serif'
    ctx.fillText('Growth', 340, 140)
    ctx.fillStyle = '#4ade80'
    ctx.fillText('+24%', 440, 140)
    texture.needsUpdate = true
  }

  return {
    texture,
    update(t, animate = true) {
      const q = animate ? Math.floor(t * 12) : 0 // ~12 fps is plenty for a screen
      if (q !== last) {
        last = q
        draw(animate ? t : 2)
      }
    },
    dispose() {
      texture.dispose()
    },
  }
}

/** Phone showing a simple mobile app with a pulsing notification. */
function createPhoneScreen({ w = 180, h = 360 } = {}) {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  let last = -1
  const round = (x, y, rw, rh, r, color) => {
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.roundRect(x, y, rw, rh, r)
    ctx.fill()
  }
  function draw(step) {
    const g = ctx.createLinearGradient(0, 0, 0, h)
    g.addColorStop(0, '#1d4ed8')
    g.addColorStop(1, '#0b1630')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#fff'
    ctx.font = 'bold 18px Inter, system-ui, sans-serif'
    ctx.fillText('Hello, Ada', 16, 46)
    ctx.fillStyle = '#bfdbfe'
    ctx.font = '12px Inter, system-ui, sans-serif'
    ctx.fillText('Your orders today', 16, 66)
    round(16, 84, w - 32, 70, 14, 'rgba(255,255,255,0.14)')
    ctx.fillStyle = '#fff'
    ctx.font = 'bold 28px Inter, system-ui, sans-serif'
    ctx.fillText(String(128 + step), 30, 130)
    for (let i = 0; i < 3; i++) {
      const active = i === step % 3
      round(16, 170 + i * 52, w - 32, 42, 12, active ? '#38bdf8' : 'rgba(255,255,255,0.10)')
      round(26, 180 + i * 52, 22, 22, 11, active ? '#fff' : 'rgba(255,255,255,0.35)')
      round(58, 186 + i * 52, 70, 8, 4, active ? '#0b1630' : 'rgba(255,255,255,0.35)')
    }
    round(w / 2 - 30, h - 22, 60, 5, 3, 'rgba(255,255,255,0.6)')
    texture.needsUpdate = true
  }
  return {
    texture,
    update(t, animate = true) {
      const step = animate ? Math.floor(t / 1.2) % 30 : 0
      if (step !== last) {
        last = step
        draw(step)
      }
    },
    dispose() {
      texture.dispose()
    },
  }
}

/** Code glyphs that rise from the keyboard towards the screens while she types. */
function createCodeFlow({ origin = new THREE.Vector3(0.02, 1.02, -0.14), count = 16 } = {}) {
  const glyphs = [
    ['{ }', '#fb923c'],
    ['</>', '#38bdf8'],
    ['=>', '#a78bfa'],
    ['()', '#4ade80'],
    ['01', '#7dd3fc'],
    [';', '#f472b6'],
    ['[ ]', '#fcd34d'],
  ]
  const textures = glyphs.map(([text, color]) => {
    const c = document.createElement('canvas')
    c.width = 128
    c.height = 64
    const ctx = c.getContext('2d')
    ctx.font = 'bold 40px ui-monospace, Menlo, Consolas, monospace'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.shadowColor = color
    ctx.shadowBlur = 12
    ctx.fillStyle = color
    ctx.fillText(text, 64, 34)
    const tex = new THREE.CanvasTexture(c)
    tex.colorSpace = THREE.SRGBColorSpace
    return tex
  })
  const group = new THREE.Group()
  const LIFE = 2.4
  const parts = Array.from({ length: count }, (_, i) => {
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: textures[i % textures.length], transparent: true, depthWrite: false, opacity: 0 }))
    sprite.scale.set(0.15, 0.075, 1)
    group.add(sprite)
    // stagger births so the stream is continuous
    return { sprite, born: -(i / count) * LIFE, start: new THREE.Vector3(), vel: new THREE.Vector3() }
  })
  const respawn = (p, t) => {
    p.born = t
    p.start.set(origin.x + (Math.random() - 0.5) * 0.3, origin.y, origin.z + (Math.random() - 0.5) * 0.06)
    p.vel.set((Math.random() - 0.5) * 0.16, 0.2 + Math.random() * 0.08, -0.1 - Math.random() * 0.08)
    p.sprite.material.map = textures[Math.floor(Math.random() * textures.length)]
  }
  return {
    group,
    update(t) {
      parts.forEach((p) => {
        let age = t - p.born
        if (age > LIFE || age < 0) {
          respawn(p, t)
          age = 0
        }
        const k = age / LIFE
        p.sprite.position.copy(p.start).addScaledVector(p.vel, age)
        p.sprite.position.x += Math.sin(age * 3 + p.born) * 0.015
        const sc = 0.12 + k * 0.08
        p.sprite.scale.set(sc * 2, sc, 1)
        p.sprite.material.opacity = Math.min(1, age / 0.25) * (1 - Math.max(0, (k - 0.6) / 0.4)) * 0.95
      })
    },
    dispose() {
      textures.forEach((x) => x.dispose())
      parts.forEach((p) => p.sprite.material.dispose())
    },
  }
}

/* ------------------------------------------------------------------ */
/* Geometry helpers                                                    */
/* ------------------------------------------------------------------ */
const UP = new THREE.Vector3(0, 1, 0)

function box(w, h, d, color, opts = {}) {
  return new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial({ color, roughness: 0.6, ...opts }))
}

/** A capsule spanning two points; call setLimb again to move it. */
function limb(a, b, radius, material) {
  const len = a.distanceTo(b)
  const mesh = new THREE.Mesh(new THREE.CapsuleGeometry(radius, len, 6, 14), material)
  setLimb(mesh, a, b)
  return mesh
}
function setLimb(mesh, a, b) {
  mesh.position.copy(a).add(b).multiplyScalar(0.5)
  mesh.quaternion.setFromUnitVectors(UP, b.clone().sub(a).normalize())
}

function radialGlowTexture([r, g, b]) {
  const c = document.createElement('canvas')
  c.width = c.height = 256
  const ctx = c.getContext('2d')
  const grad = ctx.createRadialGradient(128, 128, 0, 128, 128, 128)
  grad.addColorStop(0, `rgba(${r},${g},${b},0.95)`)
  grad.addColorStop(0.55, `rgba(${r},${g},${b},0.55)`)
  grad.addColorStop(1, `rgba(${r},${g},${b},0)`)
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, 256, 256)
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

/* ------------------------------------------------------------------ */
/* Scene                                                               */
/* ------------------------------------------------------------------ */
function buildScene(screens) {
  const root = new THREE.Group()
  const V = (x, y, z) => new THREE.Vector3(x, y, z)

  // Platform
  const platform = new THREE.Mesh(
    new THREE.CylinderGeometry(1.62, 1.66, 0.12, 72),
    new THREE.MeshStandardMaterial({ color: COLORS.platform, roughness: 0.8, metalness: 0.1 }),
  )
  platform.position.set(0.15, -0.06, -0.2)
  platform.receiveShadow = true
  root.add(platform)

  const glow = new THREE.Mesh(
    new THREE.CircleGeometry(1.3, 64),
    new THREE.MeshBasicMaterial({ map: radialGlowTexture(COLORS.glow), transparent: true, depthWrite: false }),
  )
  glow.rotation.x = -Math.PI / 2
  glow.position.set(0.15, 0.002, -0.2)
  root.add(glow)

  const ringMat = new THREE.MeshBasicMaterial({ color: COLORS.ring })
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.64, 0.016, 12, 120), ringMat)
  ring.rotation.x = Math.PI / 2
  ring.position.set(0.15, 0, -0.2)
  root.add(ring)
  const ring2 = new THREE.Mesh(
    new THREE.TorusGeometry(1.8, 0.008, 8, 120),
    new THREE.MeshBasicMaterial({ color: COLORS.ring, transparent: true, opacity: 0.35 }),
  )
  ring2.rotation.x = Math.PI / 2
  ring2.position.set(0.15, -0.1, -0.2)
  root.add(ring2)

  // Desk: wood top with a white edge band, white loop-frame legs, crossbeam and drawer pedestal
  const desk = new THREE.Group()
  const frame = { metalness: 0.35, roughness: 0.35 }
  const FRAME = '#e5e7eb'
  const top = box(2.0, 0.055, 0.95, COLORS.wood, { roughness: 0.65 })
  top.position.set(0.15, 0.937, -0.38)
  desk.add(top)
  const edge = box(2.02, 0.018, 0.97, '#f8fafc', { roughness: 0.4 })
  edge.position.set(0.15, 0.901, -0.38)
  desk.add(edge)
  ;[-0.72, 1.02].forEach((x) => {
    ;[-0.8, 0.02].forEach((z) => {
      const post = box(0.05, 0.86, 0.05, FRAME, frame)
      post.position.set(x, 0.46, z)
      desk.add(post)
    })
    const foot = box(0.06, 0.035, 0.9, FRAME, frame)
    foot.position.set(x, 0.018, -0.39)
    desk.add(foot)
    const rail = box(0.05, 0.04, 0.86, FRAME, frame)
    rail.position.set(x, 0.872, -0.39)
    desk.add(rail)
  })
  const beam = box(1.7, 0.05, 0.035, FRAME, frame)
  beam.position.set(0.15, 0.62, -0.8)
  desk.add(beam)
  // Drawer pedestal on small casters
  const ped = box(0.42, 0.66, 0.66, '#f1f5f9', { roughness: 0.45 })
  ped.position.set(-0.45, 0.39, -0.43)
  desk.add(ped)
  for (let i = 0; i < 3; i++) {
    const front = box(0.38, 0.19, 0.012, COLORS.wood, { roughness: 0.6 })
    front.position.set(-0.45, 0.6 - i * 0.215, -0.094)
    desk.add(front)
    const pull = box(0.12, 0.014, 0.016, '#94a3b8', { metalness: 0.7, roughness: 0.25 })
    pull.position.set(-0.45, 0.66 - i * 0.215, -0.083)
    desk.add(pull)
  }
  ;[
    [-0.62, -0.72],
    [-0.28, -0.72],
    [-0.62, -0.14],
    [-0.28, -0.14],
  ].forEach(([x, z]) => {
    const caster = new THREE.Mesh(new THREE.SphereGeometry(0.025, 10, 8), new THREE.MeshStandardMaterial({ color: '#334155' }))
    caster.position.set(x, 0.03, z)
    desk.add(caster)
  })
  root.add(desk)

  // iMac-style all-in-ones: thin tinted aluminium body, white bezel, coloured chin, angled foot
  const imac = (x, rotY, screen, tint) => {
    const g = new THREE.Group()
    g.position.set(x, 1.351, -0.72)
    g.rotation.y = rotY
    g.scale.setScalar(1.12)
    const alu = { metalness: 0.55, roughness: 0.32 }
    const back = box(0.9, 0.64, 0.022, tint, alu)
    g.add(back)
    const chin = box(0.9, 0.1, 0.024, tint, { ...alu, roughness: 0.25 })
    chin.position.set(0, -0.27, 0.001)
    g.add(chin)
    const bezel = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.54), new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.3 }))
    bezel.position.set(0, 0.05, 0.0125)
    g.add(bezel)
    const display = new THREE.Mesh(new THREE.PlaneGeometry(0.85, 0.49), new THREE.MeshBasicMaterial({ map: screen.texture }))
    display.position.set(0, 0.05, 0.0135)
    g.add(display)
    const foot = box(0.22, 0.4, 0.018, tint, alu)
    foot.position.set(0, -0.3, -0.07)
    foot.rotation.x = 0.32
    g.add(foot)
    const plate = box(0.24, 0.012, 0.2, tint, alu)
    plate.position.set(0, -0.335, -0.1)
    g.add(plate)
    return g
  }
  root.add(imac(-0.36, 0.08, screens.dashboard, '#9cc3f5'))
  root.add(imac(0.62, -0.32, screens.code, '#c4b5fd'))

  // MacBook-style laptop: silver aluminium, black bezel, dark keys + trackpad
  const silver = { metalness: 0.6, roughness: 0.3 }
  const laptop = new THREE.Group()
  laptop.position.set(0.82, 0.974, -0.18)
  laptop.rotation.y = -0.55
  laptop.scale.setScalar(1.15)
  const lBase = box(0.42, 0.014, 0.29, '#c9ced6', silver)
  laptop.add(lBase)
  const lKeys = box(0.36, 0.003, 0.12, '#1f2430')
  lKeys.position.set(0, 0.008, -0.05)
  laptop.add(lKeys)
  const pad = box(0.15, 0.002, 0.09, '#b7bdc7', silver)
  pad.position.set(0, 0.008, 0.08)
  laptop.add(pad)
  const lid = new THREE.Group()
  lid.position.set(0, 0.007, -0.145)
  lid.rotation.x = -0.3
  const lidBody = box(0.42, 0.28, 0.008, '#c9ced6', silver)
  lidBody.position.y = 0.14
  lid.add(lidBody)
  const lBezel = new THREE.Mesh(new THREE.PlaneGeometry(0.405, 0.265), new THREE.MeshStandardMaterial({ color: '#05070c', roughness: 0.2 }))
  lBezel.position.set(0, 0.14, 0.0045)
  lid.add(lBezel)
  const lDisplay = new THREE.Mesh(new THREE.PlaneGeometry(0.385, 0.24), new THREE.MeshBasicMaterial({ map: screens.laptop.texture }))
  lDisplay.position.set(0, 0.137, 0.005)
  lid.add(lDisplay)
  laptop.add(lid)
  root.add(laptop)

  // Magic-keyboard style: thin silver board with white keys
  const keyboard = box(0.46, 0.014, 0.14, '#d5dae1', silver)
  keyboard.position.set(0.02, 0.976, -0.14)
  root.add(keyboard)
  const keys = box(0.43, 0.005, 0.11, '#f8fafc', { roughness: 0.4 })
  keys.position.set(0.02, 0.985, -0.14)
  const mat = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.006, 0.42), new THREE.MeshStandardMaterial({ color: '#1e1b4b', roughness: 0.9 }))
  mat.position.set(0.12, 0.968, -0.15)
  root.add(mat)
  const matEdge = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.007, 0.012), new THREE.MeshBasicMaterial({ color: '#8b5cf6' }))
  matEdge.position.set(0.12, 0.968, 0.06)
  root.add(matEdge)
  root.add(keys)

  // Keyboard, mouse, mug
  const mouse = new THREE.Mesh(new THREE.SphereGeometry(0.035, 16, 12), new THREE.MeshStandardMaterial({ color: '#e2e8f0' }))
  mouse.scale.set(1, 0.5, 1.4)
  mouse.position.set(0.4, 0.981, -0.12)
  root.add(mouse)
  const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.045, 0.11, 24), new THREE.MeshStandardMaterial({ color: COLORS.accent }))
  mug.position.set(1.02, 1.02, -0.46)
  root.add(mug)
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.009, 8, 16), mug.material)
  handle.position.set(1.07, 1.02, -0.46)
  root.add(handle)

  // Plant
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.06, 0.14, 20), new THREE.MeshStandardMaterial({ color: '#e2e8f0', roughness: 0.5 }))
  pot.position.set(-0.74, 1.035, -0.06)
  root.add(pot)
  const leafMat = new THREE.MeshStandardMaterial({ color: COLORS.leaf, roughness: 0.7 })
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2
    const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.36, 6), leafMat)
    leaf.position.set(-0.74 + Math.cos(a) * 0.04, 1.23, -0.06 + Math.sin(a) * 0.04)
    leaf.rotation.set(Math.sin(a) * 0.45, 0, -Math.cos(a) * 0.45)
    root.add(leaf)
  }

  // Floor lamp beside the desk, arching over the right corner
  const lampMat = new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.4, metalness: 0.2 })
  const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.15, 0.03, 28), lampMat)
  lampBase.position.set(1.42, 0.015, -0.62)
  root.add(lampBase)
  const pole = limb(new THREE.Vector3(1.42, 0.03, -0.62), new THREE.Vector3(1.42, 1.72, -0.62), 0.014, lampMat)
  const arc = limb(new THREE.Vector3(1.42, 1.72, -0.62), new THREE.Vector3(1.16, 1.8, -0.44), 0.012, lampMat)
  root.add(pole, arc)
  const shade = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.15, 24, 1, true), new THREE.MeshStandardMaterial({ color: COLORS.accent, side: THREE.DoubleSide, roughness: 0.5 }))
  shade.position.set(1.12, 1.74, -0.42)
  root.add(shade)
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.04, 12, 10), new THREE.MeshBasicMaterial({ color: '#fff7d6' }))
  bulb.position.set(1.12, 1.69, -0.42)
  root.add(bulb)

  // Phone on a little stand
  const phone = new THREE.Group()
  phone.position.set(-0.4, 1.06, -0.22)
  phone.rotation.set(-0.25, 0.35, 0)
  phone.scale.setScalar(1.15)
  const phoneBody = box(0.09, 0.18, 0.012, '#0f172a', { roughness: 0.3 })
  phone.add(phoneBody)
  const phoneDisplay = new THREE.Mesh(new THREE.PlaneGeometry(0.082, 0.165), new THREE.MeshBasicMaterial({ map: screens.phone.texture }))
  phoneDisplay.position.z = 0.0065
  phone.add(phoneDisplay)
  root.add(phone)
  const stand = box(0.08, 0.02, 0.07, '#334155')
  stand.position.set(-0.4, 0.975, -0.2)
  root.add(stand)

  // Chair + avatar
  const PIVOT_Z = 0.36
  const seat = new THREE.Group()
  seat.position.set(0.02, 0, PIVOT_Z)
  root.add(seat)

  const metal = new THREE.MeshStandardMaterial({ color: '#111827', roughness: 0.5, metalness: 0.3 })
  const chairMat = new THREE.MeshStandardMaterial({ color: COLORS.chair, roughness: 0.55 })
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.34, 12), metal)
  post.position.y = 0.26
  seat.add(post)
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.03, 0.045), metal)
    leg.position.set(Math.cos(a) * 0.15, 0.09, Math.sin(a) * 0.15)
    leg.rotation.y = -a
    seat.add(leg)
    const wheel = new THREE.Mesh(new THREE.SphereGeometry(0.03, 10, 8), metal)
    wheel.position.set(Math.cos(a) * 0.29, 0.035, Math.sin(a) * 0.29)
    seat.add(wheel)
  }
  const cushion = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.08, 0.5), chairMat)
  cushion.position.set(0, 0.46, 0)
  seat.add(cushion)
  const back = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.42, 0.07), chairMat)
  back.position.set(0, 0.74, 0.27)
  back.rotation.x = 0.08
  seat.add(back)
  ;[-1, 1].forEach((s) => {
    const p = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.2, 0.035), metal)
    p.position.set(s * 0.28, 0.58, 0.02)
    seat.add(p)
    const pad = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.035, 0.3), metal)
    pad.position.set(s * 0.28, 0.69, -0.02)
    seat.add(pad)
  })

  // Avatar: a woman developer (local to the seat; faces -z towards the desk)
  // Upper body is built in seat coordinates inside a group scaled about the hips.
  const BODY_SCALE = 1.12
  const upperBody = new THREE.Group()
  upperBody.position.set(0, 0.56, 0.04)
  upperBody.scale.setScalar(BODY_SCALE)
  seat.add(upperBody)
  const body = new THREE.Group()
  body.position.set(0, -0.56, -0.04)
  upperBody.add(body)
  const hoodie = new THREE.MeshStandardMaterial({ color: COLORS.top, roughness: 0.8 })
  const jeans = new THREE.MeshStandardMaterial({ color: COLORS.jeans, roughness: 0.8 })
  const skin = new THREE.MeshStandardMaterial({ color: COLORS.skin, roughness: 0.6 })
  const hairMat = new THREE.MeshStandardMaterial({ color: COLORS.hair, roughness: 0.85 })
  const shoeMat = new THREE.MeshStandardMaterial({ color: COLORS.shoe, roughness: 0.6 })
  const gold = new THREE.MeshStandardMaterial({ color: COLORS.gold, roughness: 0.25, metalness: 0.8 })

  // Fitted top: narrower waist, wider shoulders
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.15, 0.3, 8, 18), hoodie)
  torso.position.set(0, 0.86, 0.07)
  torso.rotation.x = -0.12
  torso.scale.set(1.0, 1, 0.8)
  body.add(torso)
  const shoulders = new THREE.Mesh(new THREE.SphereGeometry(0.16, 20, 14), hoodie)
  shoulders.scale.set(1.3, 0.55, 0.8)
  shoulders.position.set(0, 1.04, 0.05)
  body.add(shoulders)
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.05, 0.12, 12), skin)
  neck.position.set(0, 1.14, 0.03)
  body.add(neck)

  const head = new THREE.Group()
  head.position.set(0, 1.3, 0.01)
  body.add(head)
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.12, 24, 20), skin)
  skull.scale.set(0.95, 1.05, 1)
  head.add(skull)
  // Hair cap, swept back
  const cap = new THREE.Mesh(new THREE.SphereGeometry(0.128, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.6), hairMat)
  cap.rotation.x = 0.5
  head.add(cap)
  // High ponytail: tie + braid falling down her back
  const tie = new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.014, 8, 18), new THREE.MeshStandardMaterial({ color: COLORS.accent }))
  tie.position.set(0, 0.1, 0.1)
  tie.rotation.x = 1.1
  head.add(tie)
  const braid = []
  for (let i = 0; i < 9; i++) {
    const r = 0.045 - i * 0.003
    const bead = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 10), hairMat)
    bead.position.set(0, 0.1 - i * 0.055, 0.13 + Math.sin(i * 0.5) * 0.035 + i * 0.012)
    bead.scale.set(1, 1.2, 1)
    head.add(bead)
    braid.push(bead)
  }
  // Gold hoop earrings
  ;[-1, 1].forEach((s) => {
    const hoop = new THREE.Mesh(new THREE.TorusGeometry(0.028, 0.006, 8, 20), gold)
    hoop.position.set(s * 0.118, -0.07, 0.0)
    hoop.rotation.y = Math.PI / 2
    head.add(hoop)
  })

  // Arms: shoulder -> elbow -> wrist, with hands resting over the keyboard
  const arms = [-1, 1].map((s) => {
    const shoulder = V(s * 0.2, 1.06, 0.06)
    const elbow = V(s * 0.27, 0.93, -0.12)
    const wrist = V(s * 0.1, 0.975, -0.35)
    const upper = limb(shoulder, elbow, 0.055, hoodie)
    const fore = limb(elbow, wrist.clone().lerp(elbow, 0.2), 0.043, hoodie)

    const hand = new THREE.Group()
    hand.position.copy(wrist)
    hand.rotation.y = s * 0.12
    const palm = new THREE.Mesh(new THREE.SphereGeometry(0.042, 16, 12), skin)
    palm.scale.set(0.95, 0.5, 1.25)
    palm.position.z = -0.02
    hand.add(palm)
    // Each finger hangs from its knuckle, so rotating it presses a key
    const fingers = [-1.5, -0.5, 0.5, 1.5].map((n) => {
      const finger = new THREE.Group()
      finger.position.set(n * 0.02, 0.004, -0.055 + Math.abs(n) * 0.005)
      finger.add(limb(V(0, 0, 0), V(0, 0.004, -0.028), 0.0105, skin), limb(V(0, 0.004, -0.028), V(0, -0.016, -0.052), 0.0095, skin))
      hand.add(finger)
      return finger
    })
    hand.add(limb(V(-s * 0.032, -0.002, -0.015), V(-s * 0.05, -0.012, -0.05), 0.011, skin))
    body.add(upper, fore, hand)
    return { s, elbow, wrist, fore, hand, fingers, taps: [0, 0, 0, 0], shift: 0 }
  })

  // Legs
  ;[-1, 1].forEach((s) => {
    const hip = V(s * 0.1, 0.56, 0.02)
    const knee = V(s * 0.12, 0.58, -0.32)
    const ankle = V(s * 0.13, 0.12, -0.36)
    seat.add(limb(hip, knee, 0.084, jeans), limb(knee, ankle, 0.067, jeans))
    const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.085, 0.24), shoeMat)
    shoe.position.set(s * 0.13, 0.05, -0.41)
    seat.add(shoe)
  })

  root.traverse((o) => {
    if (o.isMesh && o !== glow && o !== ring && o !== ring2) {
      o.castShadow = true
      o.receiveShadow = true
    }
  })

  return { root, seat, head, torso, arms, braid }
}

/* ------------------------------------------------------------------ */
/* React component                                                     */
/* ------------------------------------------------------------------ */
/** Turn of the whole set on its platform. The scene holds this angle; only the developer and screens move. */
const VIEW_ANGLE = -1.31

export default function DeveloperScene({ reduceMotion = false, onError }) {
  const mountRef = useRef(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    } catch {
      onError?.()
      return
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.05
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    renderer.domElement.style.display = 'block'
    mount.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 50)
    const target = new THREE.Vector3(0.15, 0.36, -0.2)

    const screens = {
      code: createCodeScreen(SNIPPETS.code, { speed: 13 }),
      dashboard: createDashboardScreen(),
      laptop: createCodeScreen(SNIPPETS.laptop, { w: 384, h: 240, size: 18, speed: 12, offset: 1.5 }),
      phone: createPhoneScreen(),
    }
    const { root, head, torso, arms, braid } = buildScene(screens)
    // Fixed three-quarter view from behind her right shoulder
    const stage = new THREE.Group()
    stage.position.set(0.15, 0, -0.2)
    stage.rotation.y = VIEW_ANGLE
    root.position.set(-0.15, 0, 0.2)
    stage.add(root)
    scene.add(stage)
    const codeFlow = createCodeFlow()
    root.add(codeFlow.group)
    if (reduceMotion) codeFlow.group.visible = false

    // Lights
    scene.add(new THREE.HemisphereLight('#c7d2fe', '#0b1630', 1.1))
    const key = new THREE.DirectionalLight('#ffffff', 2.2)
    key.position.set(-3, 6, 4)
    key.castShadow = true
    key.shadow.mapSize.set(1024, 1024)
    key.shadow.camera.left = -3
    key.shadow.camera.right = 3
    key.shadow.camera.top = 3
    key.shadow.camera.bottom = -3
    key.shadow.bias = -0.0005
    key.shadow.radius = 4
    scene.add(key)
    const screenGlow = new THREE.PointLight('#60a5fa', 4, 3, 1.6)
    screenGlow.position.set(0.05, 1.35, -0.35)
    scene.add(screenGlow)
    const lampLight = new THREE.PointLight('#ffd48a', 3, 2.2, 1.5)
    lampLight.position.set(1.1, 1.62, -0.4)
    scene.add(lampLight)
    const rim = new THREE.PointLight('#f97316', 6, 5, 1.5)
    rim.position.set(1.6, 1.6, 1.4)
    scene.add(rim)

    // Camera placement (static)
    const camPosition = new THREE.Vector3(-0.62, 0.5, 0.6).normalize().multiplyScalar(6.3).add(target)
    camera.position.copy(camPosition)
    camera.lookAt(target)

    const resize = () => {
      const w = mount.clientWidth
      const h = mount.clientHeight
      if (!w || !h) return
      renderer.setSize(w, h, false)
      renderer.domElement.style.width = '100%'
      renderer.domElement.style.height = '100%'
      camera.aspect = w / h
      // keep the platform in frame on narrow screens
      camera.zoom = Math.min(1, camera.aspect / 0.95)
      camera.updateProjectionMatrix()
    }
    const ro = new ResizeObserver(resize)
    ro.observe(mount)
    resize()

    // Loop (paused when off-screen or tab hidden)
    const clock = new THREE.Clock()
    let visible = true
    let raf = 0
    let shown = false
    const cuff = new THREE.Vector3()
    let typed = 0
    let lastTime = 0

    const frame = () => {
      raf = 0
      const t = clock.getElapsedTime()
      const animate = !reduceMotion

      const chars = screens.code.update(t, animate)
      screens.dashboard.update(t, animate)
      screens.laptop.update(t, animate)
      screens.phone.update(t, animate)

      if (animate) {
        const dt = Math.min(t - lastTime, 0.1)
        lastTime = t
        // Every character that lands on the code screen is one key press
        if (chars > typed) {
          const arm = arms[Math.random() < 0.8 ? chars % 2 : (chars + 1) % 2]
          arm.taps[Math.floor(Math.random() * 4)] = 1
          arm.shift = (Math.random() - 0.5) * 0.05
        }
        typed = chars
        arms.forEach(({ elbow, wrist, fore, hand, fingers, taps, shift }) => {
          let press = 0
          fingers.forEach((finger, i) => {
            taps[i] = Math.max(0, taps[i] - dt * 6)
            const down = Math.sin(taps[i] * Math.PI)
            finger.rotation.x = 0.22 - down * 0.6
            press = Math.max(press, down)
          })
          // the hand slides towards the next key and dips with each press
          hand.position.x += (wrist.x + shift - hand.position.x) * Math.min(1, dt * 9)
          hand.position.y = wrist.y + 0.006 - press * 0.012
          setLimb(fore, elbow, cuff.copy(hand.position).lerp(elbow, 0.2))
        })
        codeFlow.update(t)
        head.rotation.x = Math.sin(t * 1.3) * 0.05 + 0.08
        braid.forEach((b, i) => {
          b.position.x = Math.sin(t * 1.6 - i * 0.45) * 0.006 * i
        })
        head.rotation.y = Math.sin(t * 0.6) * 0.12
        torso.scale.y = 1 + Math.sin(t * 2) * 0.012

      }
      renderer.render(scene, camera)
      if (!shown) {
        shown = true
        setReady(true)
      }
      if (animate && visible && !document.hidden) raf = requestAnimationFrame(frame)
    }

    const start = () => {
      if (!raf) raf = requestAnimationFrame(frame)
    }
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) start()
    })
    io.observe(mount)
    const onVis = () => !document.hidden && start()
    document.addEventListener('visibilitychange', onVis)
    start()

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      document.removeEventListener('visibilitychange', onVis)
      Object.values(screens).forEach((s) => s.dispose())
      codeFlow.dispose()
      scene.traverse((o) => {
        if (o.isMesh) {
          o.geometry.dispose()
          const mats = Array.isArray(o.material) ? o.material : [o.material]
          mats.forEach((m) => {
            m.map?.dispose()
            m.dispose()
          })
        }
      })
      renderer.dispose()
      renderer.domElement.remove()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduceMotion])

  return (
    <div
      ref={mountRef}
      className={`absolute inset-0 transition-opacity duration-700 ${ready ? 'opacity-100' : 'opacity-0'}`}
      aria-hidden="true"
    />
  )
}
