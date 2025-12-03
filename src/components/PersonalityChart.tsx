import { useEffect, useState, useRef } from "react";
import { View, Canvas } from "@tarojs/components";
import Taro from "@tarojs/taro";
import "./PersonalityChart.scss";

interface ChartData {
  day: number;
  month: number;
  century: number;
  year: number;
  topLeft: number;
  topRight: number;
  bottomLeft: number[];
  bottomRight: number[];
  centerTop: number;
  centerLeft: number;
  centerRight: number;
  centerBottom: number;
  centerCore: number;
  leftCircle: number;
  rightCircle: number;
  topCircle: number;
  bottomCircle: number;
}

interface PersonalityChartProps {
  day: number;
  month: number;
  year: number;
}

const reduceToSingleDigit = (num: number): number => {
  while (num > 9) {
    num = num.toString().split('').reduce((sum, digit) => sum + parseInt(digit), 0);
  }
  return num;
};

export const PersonalityChart = ({ day, month, year }: PersonalityChartProps) => {
  const [chartData, setChartData] = useState<ChartData | null>(null);
  const canvasId = useRef(`chart-${Date.now()}`);

  useEffect(() => {
    // Calculate all positions
    const century = Math.floor(year / 100);
    const yearPart = year % 100;

    const dayDigit1 = Math.floor(day / 10);
    const dayDigit2 = day % 10;
    const monthDigit1 = Math.floor(month / 10);
    const monthDigit2 = month % 10;

    const centuryDigit1 = Math.floor(century / 10);
    const centuryDigit2 = century % 10;
    const yearDigit1 = Math.floor(yearPart / 10);
    const yearDigit2 = yearPart % 10;

    // Top circle (主命数)
    const topCircle = reduceToSingleDigit(day + month + year);

    // Top left (副命数)
    const topLeft = reduceToSingleDigit(dayDigit1 + dayDigit2 + monthDigit1 + monthDigit2);

    // Top right (副命数)
    const topRight = reduceToSingleDigit(centuryDigit1 + centuryDigit2 + yearDigit1 + yearDigit2);

    // Left circle
    const leftCircle = reduceToSingleDigit(topLeft);

    // Right circle
    const rightCircle = reduceToSingleDigit(topRight);

    // Center top
    const centerTop = reduceToSingleDigit(topLeft + topRight);

    // Center left
    const centerLeft = reduceToSingleDigit(dayDigit1 + dayDigit2 + centuryDigit1 + centuryDigit2);

    // Center right
    const centerRight = reduceToSingleDigit(monthDigit1 + monthDigit2 + yearDigit1 + yearDigit2);

    // Center core (red)
    const centerCore = reduceToSingleDigit(centerLeft + centerRight);

    // Center bottom
    const centerBottom = reduceToSingleDigit(dayDigit1 + monthDigit1 + centuryDigit1 + yearDigit1);

    // Bottom circle
    const bottomCircle = reduceToSingleDigit(centerTop + centerBottom);

    // Bottom left
    const bottomLeft = [
      reduceToSingleDigit(dayDigit1 + centuryDigit1),
      reduceToSingleDigit(leftCircle + bottomCircle),
      reduceToSingleDigit(dayDigit2 + centuryDigit2)
    ];

    // Bottom right
    const bottomRight = [
      reduceToSingleDigit(monthDigit1 + yearDigit1),
      reduceToSingleDigit(rightCircle + bottomCircle),
      reduceToSingleDigit(monthDigit2 + yearDigit2)
    ];

    setChartData({
      day,
      month,
      century,
      year: yearPart,
      topLeft,
      topRight,
      bottomLeft,
      bottomRight,
      centerTop,
      centerLeft,
      centerRight,
      centerBottom,
      centerCore,
      leftCircle,
      rightCircle,
      topCircle,
      bottomCircle
    });
  }, [day, month, year]);

  const drawCanvas = () => {
    if (!chartData) return;

    // 使用 requestAnimationFrame 确保在下一帧渲染时执行
    requestAnimationFrame(() => {
      const query = Taro.createSelectorQuery();
      query.select(`#${canvasId.current}`)
        .fields({ node: true, size: true })
        .exec((res) => {
          if (!res[0] || !res[0].node) return;

          const canvas = res[0].node;
          const ctx = canvas.getContext('2d');
          const dpr = Taro.getSystemInfoSync().pixelRatio || 1;
          const width = res[0].width || 600;
          const height = res[0].height || 750;

          canvas.width = width * dpr;
          canvas.height = height * dpr;
          ctx.scale(dpr, dpr);

          drawChart(ctx, chartData, width, height);
        });
    });
  };

  useEffect(() => {
    if (chartData) {
      drawCanvas();
    }
  }, [chartData]);

  const drawChart = (ctx: CanvasRenderingContext2D, data: ChartData, width: number, height: number) => {
    // 清空画布
    ctx.clearRect(0, 0, width, height);

    // 设置缩放比例（基于 600x750 的设计稿）
    const scaleX = width / 600;
    const scaleY = height / 750;
    const scale = Math.min(scaleX, scaleY);

    // 设置样式
    ctx.strokeStyle = '#000000';
    ctx.fillStyle = '#000000';
    ctx.lineWidth = 2.5 * scale;
    ctx.font = `${24 * scale}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Labels
    ctx.fillStyle = '#1a1a1a';
    ctx.font = `${24 * scale}px sans-serif`;
    ctx.fillText('日期 月份', 150 * scale, 80 * scale);
    ctx.fillText('世纪 年代', 450 * scale, 80 * scale);

    // Top circle
    ctx.beginPath();
    ctx.arc(300 * scale, 121 * scale, 35 * scale, 0, 2 * Math.PI);
    ctx.fillStyle = '#fafafa';
    ctx.fill();
    ctx.strokeStyle = '#333333';
    ctx.stroke();
    ctx.fillStyle = '#1a1a1a';
    ctx.font = `bold ${32 * scale}px sans-serif`;
    ctx.fillText(data.topCircle.toString(), 300 * scale, 121 * scale);

    // Left side - Date and Month boxes (4 boxes total)
    // Date boxes
    drawRect(ctx, 80 * scale, 101 * scale, 35 * scale, 60 * scale);
    drawRect(ctx, 115 * scale, 101 * scale, 35 * scale, 60 * scale);
    // Month boxes
    drawRect(ctx, 150 * scale, 101 * scale, 35 * scale, 60 * scale);
    drawRect(ctx, 185 * scale, 101 * scale, 35 * scale, 60 * scale);
    ctx.fillStyle = '#1a1a1a';
    ctx.font = `bold ${28 * scale}px sans-serif`;
    // Date digit 1
    ctx.fillText(data.day.toString().padStart(2, '0')[0], 97.5 * scale, 131 * scale);
    // Date digit 2
    ctx.fillText(data.day.toString().padStart(2, '0')[1], 132.5 * scale, 131 * scale);
    // Month digit 1
    ctx.fillText(data.month.toString().padStart(2, '0')[0], 167.5 * scale, 131 * scale);
    // Month digit 2
    ctx.fillText(data.month.toString().padStart(2, '0')[1], 202.5 * scale, 131 * scale);

    // Right side - Century and Year boxes (4 boxes total)
    // Century boxes
    drawRect(ctx, 380 * scale, 101 * scale, 35 * scale, 60 * scale);
    drawRect(ctx, 415 * scale, 101 * scale, 35 * scale, 60 * scale);
    // Year boxes
    drawRect(ctx, 450 * scale, 101 * scale, 35 * scale, 60 * scale);
    drawRect(ctx, 485 * scale, 101 * scale, 35 * scale, 60 * scale);
    ctx.fillStyle = '#1a1a1a';
    ctx.font = `bold ${28 * scale}px sans-serif`;
    // Century digit 1
    ctx.fillText(data.century.toString().padStart(2, '0')[0], 397.5 * scale, 131 * scale);
    // Century digit 2
    ctx.fillText(data.century.toString().padStart(2, '0')[1], 432.5 * scale, 131 * scale);
    // Year digit 1
    ctx.fillText(data.year.toString().padStart(2, '0')[0], 467.5 * scale, 131 * scale);
    // Year digit 2
    ctx.fillText(data.year.toString().padStart(2, '0')[1], 502.5 * scale, 131 * scale);

    // Top triangle (pointing down)
    ctx.beginPath();
    ctx.moveTo(80 * scale, 161 * scale);
    ctx.lineTo(520 * scale, 161 * scale);
    ctx.lineTo(300 * scale, 381 * scale);
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(300 * scale, 161 * scale);
    ctx.lineTo(300 * scale, 381 * scale);
    ctx.stroke();

    // Top left numbers with star
    ctx.fillStyle = '#dc2626';
    ctx.font = `${18 * scale}px sans-serif`;
    ctx.fillText('★', 135 * scale, 201 * scale);
    ctx.fillStyle = '#1a1a1a';
    ctx.font = `bold ${32 * scale}px sans-serif`;
    ctx.fillText(data.topLeft.toString(), 165 * scale, 221 * scale);
    ctx.fillText('7', 210 * scale, 221 * scale);

    // Top right numbers with star
    ctx.fillText('1', 365 * scale, 221 * scale);
    ctx.fillText(data.topRight.toString(), 420 * scale, 221 * scale);
    ctx.fillStyle = '#dc2626';
    ctx.font = `${18 * scale}px sans-serif`;
    ctx.fillText('★', 465 * scale, 201 * scale);

    // Center circle
    ctx.beginPath();
    ctx.arc(300 * scale, 321 * scale, 90 * scale, 0, 2 * Math.PI);
    ctx.strokeStyle = '#333333';
    ctx.stroke();

    // Diamond corner numbers
    ctx.fillStyle = '#1a1a1a';
    ctx.font = `bold ${28 * scale}px sans-serif`;
    ctx.fillText(data.centerTop.toString(), 260 * scale, 281 * scale);
    ctx.fillText(data.centerRight.toString(), 340 * scale, 281 * scale);
    ctx.fillText(data.centerLeft.toString(), 260 * scale, 381 * scale);
    ctx.fillText(data.centerBottom.toString(), 340 * scale, 381 * scale);

    // Line from right circle to center circle
    ctx.beginPath();
    ctx.moveTo(428 * scale, 321 * scale);
    ctx.lineTo(390 * scale, 321 * scale);
    ctx.stroke();

    // Core red circle
    ctx.beginPath();
    ctx.arc(300 * scale, 321 * scale, 30 * scale, 0, 2 * Math.PI);
    ctx.fillStyle = '#fafafa';
    ctx.fill();
    ctx.strokeStyle = '#dc2626';
    ctx.stroke();
    ctx.fillStyle = '#dc2626';
    ctx.font = `bold ${30 * scale}px sans-serif`;
    ctx.fillText(data.centerCore.toString(), 300 * scale, 321 * scale);

    // Left circle
    ctx.beginPath();
    ctx.arc(130 * scale, 321 * scale, 42 * scale, 0, 2 * Math.PI);
    ctx.fillStyle = '#fafafa';
    ctx.fill();
    ctx.strokeStyle = '#333333';
    ctx.stroke();
    ctx.fillStyle = '#1a1a1a';
    ctx.font = `bold ${30 * scale}px sans-serif`;
    ctx.fillText(data.leftCircle.toString(), 130 * scale, 321 * scale);

    // Line from left circle to center circle
    ctx.beginPath();
    ctx.moveTo(172 * scale, 321 * scale);
    ctx.lineTo(210 * scale, 321 * scale);
    ctx.stroke();

    // Right circle
    ctx.beginPath();
    ctx.arc(470 * scale, 321 * scale, 42 * scale, 0, 2 * Math.PI);
    ctx.fillStyle = '#fafafa';
    ctx.fill();
    ctx.strokeStyle = '#333333';
    ctx.stroke();
    ctx.fillStyle = '#1a1a1a';
    ctx.font = `bold ${30 * scale}px sans-serif`;
    ctx.fillText(data.rightCircle.toString(), 470 * scale, 321 * scale);

    // Bottom triangle (pointing up - inverted)
    ctx.beginPath();
    ctx.moveTo(80 * scale, 461 * scale);
    ctx.lineTo(520 * scale, 461 * scale);
    ctx.lineTo(300 * scale, 261 * scale);
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(300 * scale, 361 * scale);
    ctx.lineTo(300 * scale, 461 * scale);
    ctx.stroke();

    // Bottom circle
    ctx.beginPath();
    ctx.arc(300 * scale, 496 * scale, 35 * scale, 0, 2 * Math.PI);
    ctx.fillStyle = '#fafafa';
    ctx.fill();
    ctx.strokeStyle = '#333333';
    ctx.stroke();
    ctx.fillStyle = '#1a1a1a';
    ctx.font = `bold ${30 * scale}px sans-serif`;
    ctx.fillText(data.bottomCircle.toString(), 300 * scale, 496 * scale);

    // Bottom left boxes (2 boxes)
    drawRect(ctx, 80 * scale, 461 * scale, 70 * scale, 60 * scale);
    drawRect(ctx, 150 * scale, 461 * scale, 70 * scale, 60 * scale);
    ctx.fillStyle = '#1a1a1a';
    ctx.font = `bold ${28 * scale}px sans-serif`;
    ctx.fillText(data.bottomLeft[0].toString(), 115 * scale, 491 * scale);
    ctx.fillText(data.bottomLeft[2].toString(), 185 * scale, 491 * scale);

    // Bottom right boxes (2 boxes)
    drawRect(ctx, 380 * scale, 461 * scale, 70 * scale, 60 * scale);
    drawRect(ctx, 450 * scale, 461 * scale, 70 * scale, 60 * scale);
    ctx.fillStyle = '#1a1a1a';
    ctx.font = `bold ${28 * scale}px sans-serif`;
    ctx.fillText(data.bottomRight[0].toString(), 415 * scale, 491 * scale);
    ctx.fillText(data.bottomRight[2].toString(), 485 * scale, 491 * scale);
  };

  const drawRect = (ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) => {
    ctx.fillStyle = '#fafafa';
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = '#000000';
    ctx.strokeRect(x, y, w, h);
  };

  if (!chartData) return null;

  return (
    <View className="chart-container">
      <Canvas
        type="2d"
        canvasId={canvasId.current}
        id={canvasId.current}
        className="chart-canvas"
        style={{ width: '600px', height: '750px' }}
        onReady={() => {
          // Canvas 准备就绪后绘制
          drawCanvas();
        }}
      />
    </View>
  );
};

