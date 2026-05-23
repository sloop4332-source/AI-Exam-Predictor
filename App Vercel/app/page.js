
import Link from "next/link";

export default function Home() {
  return (
    <div style={{padding:40}}>
      <h1 style={{fontSize:50}}>AI Exam Predictor</h1>
      <p>Predict exam questions, get notes, and study smarter.</p>

      <Link href="/chat">
        <button style={{padding:15, marginTop:20}}>Enter App</button>
      </Link>

      <div style={{marginTop:40, padding:20, border:"1px solid #333"}}>
        <h3>🔥 Ad Space (Google AdSense Ready)</h3>
        <p>Banner will load here</p>
      </div>
    </div>
  );
}
