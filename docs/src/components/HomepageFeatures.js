// src/components/HomepageFeatures.js
import React from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import clsx from 'clsx';
import styles from './HomepageFeatures.module.css';

// Import SVG components
import RoboticsIcon from '@site/static/img/robotics-icon.svg';
import VlaIcon from '@site/static/img/vla-icon.svg';
import TransferIcon from '@site/static/img/transfer-icon.svg';

function Feature({ Svg, title, description }) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        <Svg className={styles.featureSvg} role="img" />
      </div>
      <div className="text--center padding-horiz--md">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures() {
  const features = [
    {
      title: 'Physical AI & Humanoid Robotics',
      Svg: RoboticsIcon,
      description: (
        <>
          Comprehensive guide to building intelligent humanoid robots with focus on
          Physical AI, ROS 2 control systems, and advanced perception capabilities.
        </>
      ),
    },
    {
      title: 'Vision-Language-Action Integration',
      Svg: VlaIcon,
      description: (
        <>
          Learn how to integrate vision, language, and action systems for natural
          human-robot interaction and autonomous task execution.
        </>
      ),
    },
    {
      title: 'Simulation to Real-World Transfer',
      Svg: TransferIcon,
      description: (
        <>
          Master the techniques for transferring learned behaviors from simulation
          to real-world humanoid robots with minimal performance degradation.
        </>
      ),
    },
  ];

  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {features.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}