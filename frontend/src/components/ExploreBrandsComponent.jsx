/**********************************************************************************************************
 * @file        ExploreBrandComponent.jsx
 * @description Component to explore brands based on industry or stats
 * @team        SheCodes-Hub (MSITM'26 @ McCombs School of Business, UT Austin)
 * @created     2025-11-13
 * @version     v1.0.0
 **********************************************************************************************************/
import React from "react";
import ReusableHeaderComponent from "./ReusableHeaderComponent";

const ExploreBrandsComponent = () => {
  return (
    <div style={{textAlign: 'center'}}>
      <ReusableHeaderComponent
        title="Welcome to Brand Explorer Page"
        message="Search and explore brands by industry, statistics, or other criteria."
      />
      <div style={{ marginTop: '1rem', fontStyle: 'italic', fontSize: '14px' }}>
        This page will allow users to explore brands based on industry and statistics.
      </div>
    </div>
  );
};

export default ExploreBrandsComponent;
