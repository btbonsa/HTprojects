import React from "react";
import Regiter from "../Register/index.jsx";
import { Card, Typography, Space, Divider, Steps } from "antd";
import image1 from "../../assets/1.jpg";
import image2 from "../../assets/2.jpg";
import image3 from "../../assets/3.jpg";
import image4 from "../../assets/4.jpg";
import image5 from "../../assets/5.jpg";
import image6 from "../../assets/aa.jpeg";
import image7 from "../../assets/ab.jpeg";
import image8 from "../../assets/ac.jpeg";
import image9 from "../../assets/ad.jpeg";
import image10 from "../../assets/ae.jpeg";
import image11 from "../../assets/af.jpeg";
import image12 from "../../assets/ag.jpeg";
import side1 from "../../assets/side1.jpeg";
import side2 from "../../assets/side2.jpeg";
import midile from "../../assets/midile.jpeg";
import Meta from "antd/es/card/Meta";
const AppContent = () => {
  return (
    <div style={{ marginTop: "60px", marginRight: 0 }}>
      <div className="w-full h-full" >


      </div>
      <Steps
        items={[
          { title: "signup ", description: "Go to signup icon" },
          { title: "register ", description: "register" },
          { title: "login ", description: "login" },
          { title: "order ", description: "final you can order and pay" },
        ]}
      />
      <Divider />
      <Space size={30} direction="vertical" style={{ display: "flex" }}>
        <Space
          size={50}
          direction="horizontal"
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Space size={50} direction="horizontal" style={{}}>
            <Card
              hoverable
              style={{
                width: "350px",
                height: "500px",
                backgroundColor: "#f7dacb",
                border: "none",
                borderRadius: "20px",
              }}
              cover={<img src={image10} width={"100%"} height={"400px"} />}
            >
              <Space direction="horizontal">
                <Meta title="Product Name" description="Product Description" />
                <Meta title="Product Name" description="Product Description" />
              </Space>
            </Card>
            <Card
              hoverable
              style={{
                width: "350px",
                height: "500px",
                backgroundColor: "#cbccf7",
                border: "none",
                borderRadius: "20px",
                overflow: "hidden",
                animation: "slideIn 0.5s ease-in-out",
              }}
              cover={<img src={image11} width={"100%"} height={"400px"} />}
            >
              <Typography.Title level={4}>Product Name</Typography.Title>
            </Card>
            <Card
              hoverable
              style={{
                width: "350px",
                height: "500px",
                backgroundColor: "#cbe9f7",
                border: "none",
                borderRadius: "20px",
                overflow: "hidden",
                animation: "slideIn 0.5s ease-in-out",
              }}
              cover={<img src={image12} width={"100%"} height={"400px"} />}
            >
              <Typography.Title level={4}>Product Name</Typography.Title>
            </Card>
            <Card
              hoverable
              style={{
                width: "350px",
                height: "500px",
                backgroundColor: "#8496c4",
                border: "none",
                borderRadius: "20px",
                overflow: "hidden",
                animation: "slideIn 0.5s ease-in-out",
              }}
              cover={<img src={image7} width={"20px"} height={"400px"} />}
            >
              <Typography.Title level={4}>Product Name</Typography.Title>
            </Card>
          </Space>
        </Space>
        <Space
          style={{
            marginTop: "200px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
          direction="vertical"
          size={80}
        >
          <Typography.Title
            level={2}
            style={{
              textAlign: "center",
              fontSize: "50px",
              fontWeight: "bold",
            }}
          >
            {" "}
            View Our Range of Categories
          </Typography.Title>
          <Space direction="horizontal" size={40}>
            <Divider />
            <Card
              hoverable
              style={{ width: "350px", height: "500px" }}
              cover={
                <img
                  src={side1}
                  width={"100%"}
                  height={"520px"}
                  borderRadius={"20px"}
                />
              }
            ></Card>
            <Space direction="vertical" size={40}>
              <Card
                hoverable
                style={{ width: "350px", height: "220px" }}
                cover={<img src={midile} height={"220px"} />}
              ></Card>
              <Card
                hoverable
                style={{ width: "350px", height: "220px" }}
                cover={<img src={midile} height={"220px"} />}
              ></Card>
            </Space>
            <Card
              hoverable
              style={{ width: "350px", height: "500px" }}
              cover={
                <img
                  src={side2}
                  width={"100%"}
                  height={"520px"}
                  borderRadius={"20px"}
                />
              }
            ></Card>
          </Space>
        </Space>
        <Space
          style={{
            display: "flex",
            justifyContent: "inline-start",
            alignItems: "inline-start",
            margin: "20px",
          }}
        >
          {" "}
        </Space>

        <Space
          size={50}
          direction="vertical"
          style={{
            display: "flex",
          }}
        >
          <Space style={{ position: "relative", left: "300px" }}>
            {" "}
            <Typography.Title level={3} style={{ textAlign: "inline-start" }}>
              MOST POPULAR PRODUCTS
            </Typography.Title>
          </Space>

          <Space
            size={50}
            direction="horizontal"
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Card
              hoverable
              style={{
                width: "350px",
                height: "500px",
                backgroundColor: "#fff",
                border: "none",
                borderRadius: "20px",
                animation: "slideIn 0.5s ease-in-out",
              }}
            >
              <Typography.Title level={4}>Product Name</Typography.Title>
            </Card>
            <Card
              hoverable
              style={{
                width: "350px",
                height: "500px",
                backgroundColor: "#fff",
                border: "none",
                borderRadius: "20px",
                overflow: "hidden",
                animation: "slideIn 0.5s ease-in-out",
              }}
            >
              <Typography.Title level={4}>Product Name</Typography.Title>
            </Card>
            <Card
              hoverable
              style={{
                width: "350px",
                height: "500px",
                backgroundColor: "#fff",
                border: "none",
                borderRadius: "20px",
                overflow: "hidden",
                animation: "slideIn 0.5s ease-in-out",
              }}
            >
              <Typography.Title level={4}>Product Name</Typography.Title>
            </Card>
            <Card
              hoverable
              style={{
                width: "350px",
                height: "500px",
                backgroundColor: "#fff",
                border: "none",
                borderRadius: "20px",
                overflow: "hidden",
                animation: "slideIn 0.5s ease-in-out",
              }}
            >
              <Typography.Title level={4}>Product Name</Typography.Title>
            </Card>
          </Space>
        </Space>
        <Space
          size={50}
          direction="horizontal"
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Space size={50} direction="horizontal" style={{}}>
            <Card
              hoverable
              style={{
                width: "350px",
                height: "500px",
                backgroundColor: "#fff",
                border: "none",
                borderRadius: "20px",
                animation: "slideIn 0.5s ease-in-out",
              }}
            >
              <Typography.Title level={4}>Product Name</Typography.Title>
            </Card>
            <Card
              hoverable
              style={{
                width: "350px",
                height: "500px",
                backgroundColor: "#fff",
                border: "none",
                borderRadius: "20px",
                overflow: "hidden",
                animation: "slideIn 0.5s ease-in-out",
              }}
            >
              <Typography.Title level={4}>Product Name</Typography.Title>
            </Card>
            <Card
              hoverable
              style={{
                width: "350px",
                height: "500px",
                backgroundColor: "#fff",
                border: "none",
                borderRadius: "20px",
                overflow: "hidden",
                animation: "slideIn 0.5s ease-in-out",
              }}
            >
              <Typography.Title level={4}>Product Name</Typography.Title>
            </Card>
            <Card
              hoverable
              style={{
                width: "350px",
                height: "500px",
                backgroundColor: "#fff",
                border: "none",
                borderRadius: "20px",
                overflow: "hidden",
                animation: "slideIn 0.5s ease-in-out",
              }}
            >
              <Typography.Title level={4}>Product Name</Typography.Title>
            </Card>
          </Space>
        </Space>
        <div style={{
          display:"flex",
          justifyContent:"center",
          marginBottom:"30px",
          position:"relative",
          right:"175px"
        }}>
          

          <Regiter />
        </div>
      </Space>
    </div>
  );
};

export default AppContent;
