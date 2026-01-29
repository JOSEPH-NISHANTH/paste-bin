import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

export default function ViewPaste() {
  const { id } = useParams();
  const [content, setContent] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Use relative URL with proxy
    fetch(`/paste/${id}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        return res.json();
      })
      .then((data) => {
        if (data.error) {
          setError(data.error);
        } else {
          setContent(data.content);
        }
      })
      .catch((err) => {
        setError(`Failed to load paste: ${err.message}`);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div style={{ padding: 20 }}>Loading...</div>;
  if (error) return <div style={{ padding: 20, color: 'red' }}>{error}</div>;

  return (
    <div style={{ padding: 20 }}>
      <h1>Paste #{id}</h1>
      <pre style={{ 
        background: '#f5f5f5', 
        padding: 15, 
        borderRadius: 5,
        whiteSpace: 'pre-wrap',
        wordWrap: 'break-word'
      }}>
        {content}
      </pre>
    </div>
  );
}