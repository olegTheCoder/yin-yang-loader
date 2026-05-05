import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { YinYangLoader } from './YinYangLoader';

const meta: Meta<typeof YinYangLoader> = {
  title: 'YinYangLoader',
  component: YinYangLoader,
  parameters: {
    layout: 'centered',
    backgrounds: { default: 'dark' },
  },
  argTypes: {
    size: {
      control: { type: 'range', min: 40, max: 400, step: 10 },
    },
    yinColor: { control: 'color' },
    yangColor: { control: 'color' },
    strokeColor: { control: 'color' },
    speed: {
      control: { type: 'range', min: 0.1, max: 4, step: 0.1 },
    },
    showShadow: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof YinYangLoader>;

export const Default: Story = {
  args: {},
};

export const Small: Story = {
  args: { size: 60 },
};

export const Large: Story = {
  args: { size: 200 },
};

export const RedBlack: Story = {
  args: { yinColor: '#8b0000', yangColor: '#ff6b6b' },
};

export const BlueWhite: Story = {
  args: { yinColor: '#1a3a5c', yangColor: '#e8f4f8' },
};

export const GreenGold: Story = {
  args: { yinColor: '#1a3c34', yangColor: '#f0e6d3' },
};

export const PurplePink: Story = {
  args: { yinColor: '#2d1b69', yangColor: '#f0e6ff' },
};

export const Ocean: Story = {
  args: { yinColor: '#0a4c7f', yangColor: '#e8f4f8', strokeColor: '#7fc1d9' },
};

export const NoShadow: Story = {
  args: { showShadow: false },
};

export const HalfSpeed: Story = {
  args: { speed: 0.5 },
};

export const DoubleSpeed: Story = {
  args: { speed: 2 },
};

export const TripleSpeed: Story = {
  args: { speed: 3 },
};

export const Combined: Story = {
  args: { size: 150, yinColor: '#8b0000', yangColor: '#ffcccc', speed: 1.5 },
};
