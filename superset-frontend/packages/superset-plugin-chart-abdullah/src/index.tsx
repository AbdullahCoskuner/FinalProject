import React from 'react';
import { ChartProps } from '@superset-ui/core';

interface SupersetPluginChartAbdullahProps extends ChartProps {
  // Add any custom props here
}

export default function SupersetPluginChartAbdullah(
  props: SupersetPluginChartAbdullahProps,
) {
  const { width, height } = props;

  return (
    <div
      style={{
        width,
        height,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        backgroundColor: '#f5f5f5',
        borderRadius: '8px',
        padding: '20px',
        boxSizing: 'border-box',
      }}
    >
      <h2 style={{ color: '#333', marginBottom: '10px' }}>
        Abdullah Coşkuner - Hello World
      </h2>
      <p style={{ color: '#666', fontSize: '14px', textAlign: 'center' }}>
        Developed by Abdullah Coşkuner - Fall 2025
      </p>
      <p style={{ color: '#999', fontSize: '12px', marginTop: '15px' }}>
        This is a custom Superset visualization plugin
      </p>
    </div>
  );
}
