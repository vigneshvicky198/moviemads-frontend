import React, { useEffect, useState, useRef } from "react";
import styled from "styled-components";
import { useParams } from "react-router-dom";
import axios from "axios";
import { Button, ConfigProvider, Form, Input, Modal, message, Skeleton } from "antd";
import { StarOutlined } from "@ant-design/icons";
import Footer from "../Footer/Footer";
import TextArea from "antd/es/input/TextArea";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import Topnav from "../TopNav/Topnav";
import Header from "../Header";
import ShareButton from "./ShareButton";

const DancerDetails = () => {
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [modalVisible1, setModalVisible1] = useState(false);
  const [modalVisible2, setModalVisible2] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedVideoIndex, setSelectedVideoIndex] = useState(0);
  const [form] = Form.useForm();
  const { id } = useParams();
  const API_URL = process.env.REACT_APP_API_URL;
  
  // Refs to control videos
  const videoRefs = useRef([]);
  const modalVideoRefs = useRef([]);

  const handleVideoOpen = (index) => {
    setSelectedVideoIndex(index);
    setModalVisible2(true);
  };

  const handleOpenModal = (index) => {
    setSelectedImageIndex(index);
    setModalVisible(true);
  };

  const handleOpenModal1 = () => {
    setModalVisible1(true);
  };

  const handleCloseModal = () => {
    setModalVisible(false);
  };

  const handleCloseModal1 = () => {
    setModalVisible1(false);
  };

  const handleVideoClose = () => {
    // Pause all videos when closing the modal
    if (videoRefs.current) {
      videoRefs.current.forEach(video => {
        if (video) video.pause();
      });
    }
    if (modalVideoRefs.current) {
      modalVideoRefs.current.forEach(video => {
        if (video) video.pause();
      });
    }
    setModalVisible2(false);
  };

  const fetchData = async () => {
    try {
      const response = await axios.get(
        `${API_URL}/api/Dancers/${id}?populate=*`
      );
      const responseData = response.data.data;
      setDetails(responseData);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [id]);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      await axios.post(`${API_URL}/api/hiring-models`, {
        data: {
          Name: values.yourName,
          MobileNumber: values.mobile,
          Email: values.emailId,
          Message: values.messages,
          dancer: id
        }
      });
      message.success('Dancer Request submitted successfully!');
      setModalVisible1(false);
      form.resetFields();
    } catch (error) {
      console.error(error);
      message.error('Failed to submit the dancer request!');
    }
  };

  const url = window.location.href;
  const title = "Check this out!";

  return (
    <>
      <Topnav />
      <Header />
      <Container>
        {loading ? (
          <Skeleton
            avatar
            paragraph={{
              rows: 4,
            }}
          />
        ) : (
          <>
            <Backdrop>
              <img
                alt="Backdrop"
                src={`${API_URL}${details?.attributes?.Thumbnail?.data[0]?.attributes?.url}`}
              />
            </Backdrop>

            <DetailsContainer>
              <Title>{details?.attributes.Name}</Title>
              <Lang>
                {details?.attributes.Category}
                <span
                  style={{
                    fontWeight: "bold",
                    color: "red",
                    fontSize: "1.5em",
                    padding: '5px',
                  }}
                >|</span>{details?.attributes.Language}
              </Lang>
              <div className="two-input" style={{ margin: "10px 0" }}>
                <Look>
                  <span>
                    <StarOutlined /> Height:{" "}
                  </span>{" "}
                  {details?.attributes.Height} cm
                </Look>
                <Look>
                  <span>
                    <StarOutlined /> Weight:{" "}
                  </span>
                  {details?.attributes.Weight} kg
                </Look>
              </div>

              <Look style={{ margin: "10px 0" }}>
                <span>
                  <StarOutlined /> Age:{" "}
                </span>{" "}
                {details?.attributes?.Age}
              </Look>
              <Look style={{ margin: "10px 0" }}>
                <span>
                  <StarOutlined /> Dance Style:{" "}
                </span>
                {details?.attributes?.DanceStyle}{" "}
              </Look>

              <Look style={{ margin: "10px 0" }}>
                <span>
                  <StarOutlined /> Year Of Exp:{" "}
                </span>
                {details?.attributes?.Yearofexperience}{" "}
              </Look>
              <Look style={{ margin: "10px 0" }}>
                <span>
                  <StarOutlined /> Performance Preference:{" "}
                </span>
                {details?.attributes?.PerformancePreference}{" "}
              </Look>

              <Look style={{ margin: "10px 0" }}>
                <span>
                  <StarOutlined /> Next Step:{" "}
                </span>
                {details?.attributes?.NextSteps}{" "}
              </Look>

              <Look><span> <StarOutlined /> Dancer_ID:{" "}</span>{details?.attributes?.Dancer_ID || "Dancer ID Does Not Exists"}</Look>

              <Description>{details?.attributes.Description} </Description>
              <div className="two-input" style={{ margin: "10px 0" }}>
                <PlayButton onClick={handleOpenModal1}>Hire me</PlayButton>
                <div>
                  <ShareButton url={url} title={title} />
                </div>
              </div>
              <Modal
                visible={modalVisible1}
                onCancel={handleCloseModal1}
                footer={null}
                style={{ background: 'none' }}
              >
                <ConfigProvider
                  theme={{
                    token: {
                      colorPrimary: "#fba010",
                      colorText: "#ffffff",
                      colorIcon: "#ffffff",
                    },
                    components: {
                      Button: {
                        colorPrimary: "#e50914",
                        algorithm: true,
                        colorBgContainerDisabled: "#495057",
                      },
                      Form: {
                        colorPrimary: "#ffffff",
                        colorText: "#ffffff",
                        colorTextTertiary: "#ffffff",
                        colorTextSecondary: "#ffffff",
                        colorFillSecondary: "#ffffff",
                        algorithm: true,
                        labelColor: "#ffffff",
                      },
                      Typography: {
                        colorPrimary: "#ffffff",
                      },
                      Notification: {
                        colorBgElevated: "#212529",
                      },
                      Input: {
                        colorBgContainer: "#212529",
                        colorPrimary: "#fba010",
                        algorithm: true,
                        colorText: "#ffffff",
                        colorBorder: "#495057",
                        borderRadius: 0,
                      },
                    },
                  }}
                >
                  <Form
                    layout="vertical"
                    size="large"
                    className="form-container"
                    style={{ padding: '20px' }}
                    form={form}
                  >
                    <div className='two-input' style={{ justifyContent: 'space-between' }}>
                      <Form.Item
                        label="Your Name"
                        name="yourName"
                        rules={[{ required: true, message: 'Please Enter Your Name!' }]}
                        className="input-container"
                      >
                        <Input />
                      </Form.Item>
                      <Form.Item
                        label="Mobile Number"
                        name="mobile"
                        rules={[{ required: true, message: 'Please Enter Mobile Number!' }, { pattern: /^[0-9]{10}$/, message: 'Please Enter Valid Mobile Number!' }]}
                        className="input-container"
                      >
                        <Input />
                      </Form.Item>
                    </div>
                    <Form.Item
                      label="Email Address"
                      name="emailId"
                      rules={[{ required: true, message: 'Please Enter Your Email address!' }]}
                      className="input-container"
                    >
                      <Input />
                    </Form.Item>
                    <Form.Item
                      label="Your Message to our Dancer"
                      name="messages"
                      rules={[{ required: true, message: 'Please Describe your Message' }]}
                      className="input-container"
                    >
                      <TextArea rows={5} />
                    </Form.Item>

                    <Form.Item>
                      <Button type="primary" htmlType="submit" onClick={handleSubmit} >
                        Submit
                      </Button>
                    </Form.Item>
                  </Form>
                </ConfigProvider>
              </Modal>
            </DetailsContainer>
          </>
        )}
      </Container>
      <h1 style={{ textAlign: "center" }}>
        <b style={{ color: "#e50914" }}>{details?.attributes.Name}'s</b> Images
      </h1>
      <Container>
        <Content1>
          {details?.attributes.Images.data.map((dancer, index) => (
            <>
              <div key={dancer.id}>
                <div className="movieTrailers-container1">
                  <img
                    src={`${API_URL}${dancer.attributes.url}`}
                    onClick={() => handleOpenModal(index)}
                    alt="Img"
                    id={dancer.id}
                  />
                </div>
              </div>
              <Modal
                visible={modalVisible}
                onCancel={handleCloseModal}
                footer={null}
                style={{ overflowY: "hidden" }}
                className='Modal-Model'
              >
                <Carousel
                  selectedItem={selectedImageIndex}
                  showThumbs={false}
                  showStatus={false}
                  infiniteLoop
                  useKeyboardArrows
                >
                  {details?.attributes.Images.data.map((dancer) => (
                    <div key={dancer.id}>
                      <img
                        className="DancerImage"
                        src={`${API_URL}${dancer.attributes.url}`}
                        alt="Img"
                      />
                    </div>
                  ))}
                </Carousel>
              </Modal>
            </>
          ))}
        </Content1>
      </Container>
      {details?.attributes?.VideoFile?.data?.length > 0 && (
        <>
          <h1 style={{ textAlign: "center" }}>
            <b style={{ color: "#e50914" }}>{details?.attributes?.Name}'s</b> Video
          </h1>

          <Container>
            <Content1>
              {details?.attributes?.VideoFile?.data?.map((dancer, index) => (
                <div key={dancer?.id}>
                  <VideoThumbnail 
                    onClick={() => handleVideoOpen(index)}
                  >
                    <video 
                      ref={el => videoRefs.current[index] = el}
                      style={{ height: '100%', width: '100%', objectFit: 'cover' }} 
                    >
                      <source src={`${API_URL}${dancer?.attributes?.url}`} type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                    <PlayOverlay>
                      <PlayIcon>▶</PlayIcon>
                    </PlayOverlay>
                  </VideoThumbnail>
                </div>
              ))}
            </Content1>
          </Container>
          
          <Modal
            visible={modalVisible2}
            onCancel={handleVideoClose}
            footer={null}
            className='video-modal'
            width="100%"
            style={{
              top: 0,
              padding: 0,
              margin: 0,
              maxWidth: '100%'
            }}
            bodyStyle={{
              padding: 0,
              margin: 0,
              height: '100vh',
              backgroundColor: '#000'
            }}
          >
            <VideoContainer>
              <video
                ref={el => modalVideoRefs.current[selectedVideoIndex] = el}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain'
                }}
                controls
                autoPlay
              >
                <source src={`${API_URL}${details?.attributes?.VideoFile?.data[selectedVideoIndex]?.attributes?.url}`} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              <CloseButton onClick={handleVideoClose}>×</CloseButton>
            </VideoContainer>
          </Modal>
        </>
      )}
      <Footer />
    </>
  );
};

export default DancerDetails;

const Container = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 0 calc(3.5vw + 5px);
  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const PlayButton = styled.button`
  padding: 12px 20px;
  border-radius: 50px;
  cursor: pointer;
  border: 0;
  background-color: white;
  box-shadow: rgb(0 0 0 / 5%) 0 0 8px;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  font-size: 15px;
  transition: all 0.5s ease;

  &:hover {
    letter-spacing: 3px;
    background-color: #e50914;
    color: hsl(0, 0%, 100%);
    box-shadow: #e50914 0px 7px 29px 0px;
  }
  &:active {
    letter-spacing: 3px;
    background-color: #e50914;
    color: hsl(0, 0%, 100%);
    box-shadow: #e50914 0px 0px 0px 0px;
    transform: translateY(10px);
    transition: 100ms;
  }

  @media (max-width: 768px) {
    padding: 10px 15px;
    font-size: 12px;
  }
`;

const Backdrop = styled.div`
  position: relative;
  flex: 0 0 60%;
  margin-right: 20px;
  max-width: 70%;
  max-height: 60vh;
  @media (max-width: 768px) {
    max-width: 100%;
    max-height: 100%;
    margin-right: 0px;
  }
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 12px;
  }
`;

const Content1 = styled.div`
  display: grid;
  grid-gap: 25px;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  
  @media (max-width: 1200px) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
  
  @media (max-width: 900px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  
  @media (max-width: 768px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-gap: 15px;
  }
  
  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

const VideoThumbnail = styled.div`
  position: relative;
  cursor: pointer;
  height: 250px;
  overflow: hidden;
  border-radius: 8px;
  
  video {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s ease;
  }
  
  &:hover video {
    transform: scale(1.05);
  }
`;

const PlayOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.3);
  opacity: 1;
  transition: opacity 0.3s ease;
  
  ${VideoThumbnail}:hover & {
    opacity: 1;
  }
`;

const PlayIcon = styled.div`
  color: white;
  font-size: 48px;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.5);
`;

const VideoContainer = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #000;
`;

const CloseButton = styled.button`
  position: absolute;
  top: 20px;
  right: 20px;
  background: rgba(0, 0, 0, 0.5);
  color: white;
  border: none;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  font-size: 24px;
  cursor: pointer;
  z-index: 1000;
  
  &:hover {
    background: rgba(229, 9, 20, 0.8);
  }
`;

const DetailsContainer = styled.div`
  flex: 0 0 40%;
  @media (max-width: 768px) {
    margin-top: 20px;
    font-size: 12px;
  }
`;

const Title = styled.h2`
  margin-bottom: 0px;
  text-transform: uppercase;
`;

const Description = styled.p`
  line-height: 1.4;
`;

const Look = styled.p`
  line-height: 1;
  margin: 0;
  span {
    font-weight: bold;
    color: #e50914;
  }
`;

const Lang = styled.p`
  margin: 0;
  font-weight: bold;
  font-size: 1em;
  span {
    font-weight: bold;
    text-transform: uppercase;
  }
`;