import { useState } from "react";
import { View, Input, Button, Text } from "@tarojs/components";
import { PersonalityChart } from "../../components/PersonalityChart";
import "./index.scss";

const Index = () => {
  const [day, setDay] = useState<string>("19");
  const [month, setMonth] = useState<string>("05");
  const [year, setYear] = useState<string>("1992");
  const [showChart, setShowChart] = useState(false);

  const handleCalculate = () => {
    const d = parseInt(day);
    const m = parseInt(month);
    const y = parseInt(year);

    if (d >= 1 && d <= 31 && m >= 1 && m <= 12 && y >= 1900 && y <= 2100) {
      setShowChart(true);
    }
  };

  const handleReset = () => {
    setDay("");
    setMonth("");
    setYear("");
    setShowChart(false);
  };

  return (
    <View className="container">
      {/* Header */}
      <View className="header">
        <Text className="title">主性格解析</Text>
        <Text className="subtitle">数字命理学 · 生命灵数计算工具</Text>
      </View>

      {/* Form */}
      <View className="form-card">
        <View className="form-item">
          <Text className="label">日期</Text>
          <Input
            type="number"
            placeholder="1-31"
            value={day}
            onInput={(e) => setDay(e.detail.value)}
            className="input"
          />
        </View>
        <View className="form-item">
          <Text className="label">月份</Text>
          <Input
            type="number"
            placeholder="1-12"
            value={month}
            onInput={(e) => setMonth(e.detail.value)}
            className="input"
          />
        </View>
        <View className="form-item">
          <Text className="label">年份</Text>
          <Input
            type="number"
            placeholder="1900-2100"
            value={year}
            onInput={(e) => setYear(e.detail.value)}
            className="input"
          />
        </View>

        <View className="button-group">
          <Button
            onClick={handleCalculate}
            className="btn-primary"
            disabled={!day || !month || !year}
          >
            计算解析
          </Button>
          <Button onClick={handleReset} className="btn-outline">
            重置
          </Button>
        </View>
      </View>

      {/* Chart */}
      {showChart && day && month && year && (
        <View className="chart-card">
          <Text className="chart-title">
            {year}年 {month}月 {day}日
          </Text>
          <PersonalityChart
            day={parseInt(day)}
            month={parseInt(month)}
            year={parseInt(year)}
          />
        </View>
      )}

      {/* Footer */}
      <View className="footer">
        <Text className="footer-text">基于生命灵数理论的主性格解析工具</Text>
        <Text className="footer-text">© 2025 主性格解析 · 仅供参考</Text>
      </View>
    </View>
  );
};

export default Index;

