import { useState } from "react";
import axios from "axios";
import { LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip } from "recharts";

function App() {
  const [city, setCity] = useState("");
  const [data, setData] = useState([]);

  const fetchWeather = async () => {
    try {
      const apiKey = "7be08d2f33a32bbfa452e33ab2cc4fd0"; // OpenWeather에서 무료 키 발급
      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${apiKey}`
      );
      
      console.log(res.data); // 데이터 확인용

      // 3시간 단위 예보 데이터 → 시간/온도만 추출
      const chartData = res.data.list.slice(0, 10).map((item) => ({
        time: item.dt_txt.split(" ")[1].slice(0, 5),
        temp: item.main.temp,
      }));

      setData(chartData);
    } catch (err) {
      alert("데이터 불러오기 실패 😢");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>🌤 Weather Chart</h1>
      <input
        type="text"
        placeholder="도시 이름 입력 (예: Seoul)"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button onClick={fetchWeather}>조회</button>

      {data.length > 0 && (
        <LineChart
          width={600}
          height={300}
          data={data}
          margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
        >
          <Line type="monotone" dataKey="temp" stroke="#8884d8" />
          <CartesianGrid stroke="#ccc" />
          <XAxis dataKey="time" />
          <YAxis />
          <Tooltip />
        </LineChart>
      )}
    </div>
  );
}

export default App;
