import type { Meta, StoryObj } from '@storybook/react';
import DeepDive from './DeepDive';
import { mockProperties } from '@/data/mockProperties';

const meta: Meta<typeof DeepDive> = {
  title: 'Components/DeepDive',
  component: DeepDive,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof DeepDive>;

export const MarketOverview: Story = {
  args: {
    properties: mockProperties,
  },
  parameters: {
    docs: {
      description: {
        story: 'Displays market analytics and insights across all properties without focusing on a specific property.',
      },
    },
  },
};

export const SinglePropertyAnalysis: Story = {
  args: {
    property: mockProperties[2], // Mountain Cabin - mid-range price
    properties: mockProperties,
  },
  parameters: {
    docs: {
      description: {
        story: 'Shows detailed analysis of a specific property including price competitiveness, ratings, and capacity metrics compared to market averages.',
      },
    },
  },
};

export const PremiumPropertyAnalysis: Story = {
  args: {
    property: mockProperties[4], // Waterfront Penthouse - highest price
    properties: mockProperties,
  },
  parameters: {
    docs: {
      description: {
        story: 'Analyzes a premium luxury property priced above market average, showing how it compares to other listings.',
      },
    },
  },
};

export const BudgetPropertyAnalysis: Story = {
  args: {
    property: mockProperties[3], // Studio - lowest price
    properties: mockProperties,
  },
  parameters: {
    docs: {
      description: {
        story: 'Displays analytics for an affordable property priced below market average, highlighting its value proposition.',
      },
    },
  },
};
