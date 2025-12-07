import React from "react";
import { Button, Space, Typography } from "antd";

const AppFooter = () => {
  return (
    <div style={{ marginTop: "20px" }}>
      <Space style={{ display: "flex" }}>
        <Space
          size={50}
          direction="vertical"
          style={{
            display: "flex",
            textAlign: "center",
            position: "relative",
            left: "70px",
            top: "150px",
          }}
        >
          <Typography.Title
            level={2}
            style={{ color: "white", fontSize: "#abb5cf", fontWeight: "bold" }}
          >
            Have a Look at Our Unique <br /> Selling Prorpotions
          </Typography.Title>
          <Space
            size={0}
            direction="horizontal"
            style={{ position: "relative", left: "70px", bottom: "30px" }}
          >
            {" "}
            <Button> Read More</Button>
          </Space>
        </Space>
        <Space style={{ position: "relative", left: "900px", top: "120px" }}>
          {" "}
          <Typography.Paragraph
            style={{ color: "white", fontSize: "15px", colorAdjust: "exact" }}
          >
            the best styles from turkey we are just styartting journey and we
            will be a big success <br /> the best styles from turkey we are just
            styartting journey and we will be a big success <br /> the best
            styles from turkey we are just styartting journey and
          </Typography.Paragraph>
          <Typography.Title
            level={1}
            style={{
              color: "white",
              fontSize: "45px",
              fontFamily: "unset",
              position: "relative",
              top: "100px",
              right: "650px",
            }}
          >
            99%
            <Typography.Paragraph>
              this style is the best style from turkey<br/>
              what we will bring from there
            </Typography.Paragraph>
          </Typography.Title>
          <Typography.Title
            level={1}
            style={{
              color: "white",
              fontSize: "45px",
              fontFamily: "unset",
              position: "relative",
              top: "100px",
              right: "350px",
            }}
          >
            {" "}
            100%
            <Typography.Paragraph>
              this style is the best style from turkey<br/>
              what we will bring from there
            </Typography.Paragraph>
          </Typography.Title>
        </Space>
      </Space>
    </div>
  );
};

export default AppFooter;
