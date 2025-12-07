import React from "react";
import { Card, Form, Input, Button, Typography, Divider } from "antd";
const Regiter = () => {
  const onFinish = async (values) => {
    console.log("Received values of form:", values);

    const response = await fetch("http://localhost:5000/api/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(values),
    });

    const data = await response.json();
    console.log("Server response:", data);
  };

  const onFinishFailed = (errorInfo) => {
    console.log("Failed:", errorInfo);
  };

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Card
        style={{
          width: "400px",
          height: "700px",
          position: "relative",
          left: "200px",
        }}
      >
        <Typography.Title level={4}>Register</Typography.Title>
        <Divider />
        <Form
          layout="vertical"
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
          validateTrigger="onBlur"
        >
          <Form.Item
            label="Name"
            name="name"
            style={{
              fontSize: "10px",
            }}
            rules={[{ required: true, message: "Please input your name!" }]}
          >
            <Input
              style={{
                border: " 2px solid",
              }}
            />
          </Form.Item>
          <Form.Item
            label="surname"
            name="surname"
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="Email"
            name="email"
            rules={[{ required: true, message: "Please input your email!" }]}
          >
            <Input />
          </Form.Item>
           <Form.Item
            label="Password"
            name="password"
            rules={[{ required: true, message: "Please input your password!" }]}
          >
            <Input />
          </Form.Item>
          <Form.Item label="Message" name="message">
            <Input.TextArea rows={3} />
          </Form.Item>
          <Form.Item label={null}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginTop: "40px",
              }}
            >
              <Button
                type="primary"
                htmlType="submit"
                style={{ background: "#441e1e", width: "300px" }}
              >
                {" "}
                submit
              </Button>
            </div>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default Regiter;
