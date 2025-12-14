import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.
 */
const sidebars: SidebarsConfig = {
  // Manual sidebar definition for the AI Robotics book
  tutorialSidebar: [
    'intro',
    {
      type: 'category',
      label: 'Module 1: The Robotic Nervous System (ROS 2)',
      items: [
        'module1/introduction-to-ros2',
        'module1/ros2-nodes-python',
        'module1/robot-description-systems',
        'module1/ros2-packages-launch',
        'module1/first-humanoid-controller'
      ],
    },
    {
      type: 'category',
      label: 'Module 2: The Digital Twin (Gazebo + Unity)',
      items: [
        'module2/intro-digital-twin',
        'module2/gazebo-fundamentals',
        'module2/creating-environments',
        'module2/simulated-sensors',
        'module2/unity-hri',
        'module2/humanoid-digital-twin'
      ],
    },
    {
      type: 'category',
      label: 'Module 3: The AI-Robot Brain (NVIDIA Isaac Platform)',
      items: [
        'module3/isaac-sim-overview',
        'module3/isaac-ros-perception',
        'module3/navigation-2',
        'module3/reinforcement-learning',
        'module3/sim-to-real-transfer',
        'module3/navigation-demo'
      ],
    },
    {
      type: 'category',
      label: 'Module 4: Vision-Language-Action (VLA)',
      items: [
        'module4/intro-vla-robots',
        'module4/voice-to-action',
        'module4/cognitive-planning',
        'module4/vision-language-fusion',
        'module4/full-autonomy-system',
        'module4/autonomous-humanoid-project'
      ],
    }
  ],
};

export default sidebars;
