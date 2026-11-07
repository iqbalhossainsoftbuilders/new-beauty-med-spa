export default function StudioPage() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#1a1a1a', color: '#fff', fontFamily: 'sans-serif', flexDirection: 'column', gap: 16 }}>
      <h1 style={{ fontSize: 24, margin: 0 }}>Sanity Studio</h1>
      <p style={{ margin: 0, opacity: 0.6 }}>
        Run <code style={{ background: '#333', padding: '2px 6px', borderRadius: 4 }}>npm run dev</code> locally to access the studio.
      </p>
      <a href="https://www.sanity.io/manage" target="_blank" rel="noopener noreferrer" style={{ color: '#f03e2f', marginTop: 8 }}>
        Open Sanity Manage →
      </a>
    </div>
  )
}
