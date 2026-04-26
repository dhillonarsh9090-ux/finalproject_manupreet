console.log("DASHBOARD FILE LOADED");
import { useEffect, useState } from "react";

const Dashboard = () => {
  const [logs, setLogs] = useState<any[]>([]);

  useEffect(() => {
     console.log("API CALL START");
    fetch("http://localhost:5000/api/logs")
      .then(res => res.json())
      .then(data => {
        console.log("API DATA:", data);
        setLogs(data);
      });
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Logs Dashboard 🚀</h2>

      <table border={1} width="100%">
        <thead>
          <tr>
            <th>ID</th>
            <th>Level</th>
            <th>Log</th>
          </tr>
        </thead>

        <tbody>
          {logs.map((log: any, i) => (
            <tr key={i}>
              <td>{log._id}</td>
              <td>{log.level}</td>
              <td>{log.log}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Dashboard;