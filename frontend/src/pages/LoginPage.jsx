import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import { FaRegCalendarAlt, FaRegChartBar, FaHandsHelping } from 'react-icons/fa';
import { authAPI } from '../services/api';


const Container = styled.div`
  display: flex;
  min-height: 100vh;
`;

const LeftSection = styled.div`
  flex: 1;
  position: relative;
  background: 
    linear-gradient(180deg, rgba(4, 4, 4, 0.47) 90%, rgba(125, 131, 136, 0.6)), 
    url('Garbage.jpg') center/cover no-repeat;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const OverlayBox = styled.div`
  background: rgba(89, 91, 93, 0.82);
  border-radius: 16px;
  padding: 38px 32px 20px 32px;
  width: 460px;
  color: #f3e9e9ff;
`;

const Logo = styled.div`
  font-size: 2rem;
  font-weight: bold;
  letter-spacing: 2px;
  display: flex;
  align-items: center;
  margin-bottom: 4px;

  &::before {
    content: '♻️';
    margin-right: 14px;
    font-size: 2.1rem;
  }
`;

const Title = styled.h1`
  font-size: 2rem;
  margin: 0 0 10px 0;
`;

const Desc = styled.p`
  opacity: 0.87;
  font-size: 1rem;
  margin-bottom: 25px;
`;

const FeatureGrid = styled.div`
  display: flex;
  gap: 18px;
  margin-top: 15px;
`;

const FeatureCard = styled.div`
  background: #d8dad8;
  color: #000;
  border-radius: 12px;
  padding: 20px 18px 12px 18px;
  flex: 1;
  min-width: 90px;
  text-align: center;
  box-shadow: 0 1px 6px #a1aaa3;
`;

const Icon = styled.div`
  font-size: 1.8rem;
  margin-bottom: 8px;
`;

const FeatureTitle = styled.div`
  font-weight: 600;
  margin-bottom: 3px;
`;

const FeatureDesc = styled.div`
  font-size: 0.98rem;
  color: #444;
`;

const RightSection = styled.div`
  flex: 1;
  background: #4e6b5b;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const AuthBox = styled.div`
  background: #d8dad8;
  padding: 35px 28px 32px 28px;
  border-radius: 18px;
  min-width: 390px;
`;

const AuthTabs = styled.div`
  display: flex;
  margin-bottom: 23px;
`;

const Tab = styled.button`
  flex: 1;
  padding: 11px 0;
  font-size: 1.1rem;
  border: none;
  border-radius: 8px 8px 0 0;
  background: ${({ active }) => (active ? "#fff" : "#b3b4b3ff")};
  color: ${({ active }) => (active ? "#181a18ff" : "#242624ff")};
  font-weight: 600;
  cursor: pointer;
  outline: none;
`;

const AuthTitle = styled.div`
  font-size: 1.22rem;
  font-weight: 700;
  margin-bottom: 17px;
  color: #181b1aff;
`;

const Label = styled.label`
  font-size: 1.04rem;
  font-weight: 600;
  color: #050705ff;
  margin-bottom: 6px;
`;

const Input = styled.input`
  width: 100%;
  padding: 11px 13px;
  border-radius: 6px;
  border: none;
  background: #c4c4c4ff;
  margin-bottom: 20px;
  font-size: 1.05rem;
  outline: none;
`;

const Forgot = styled.div`
  color: #232523ff;
  font-size: 1rem;
  margin-bottom: 15px;
  cursor: pointer;
`;

const LoginButton = styled.button`
  width: 100%;
  padding: 13px;
  border-radius: 8px;
  background: #4b764bff;
  color: #fff;
  font-size: 1.13rem;
  border: none;
  font-weight: 600;
  margin-top: 10px;
  transition: background 0.2s;
  cursor: pointer;

  &:hover {
    background: #436146;
  }

  &:disabled {
    background: #ccc;
    cursor: not-allowed;
  }
`;

const ErrorMessage = styled.div`
  color: #d32f2f;
  font-size: 0.9rem;
  margin-bottom: 10px;
  padding: 8px;
  background: #ffebee;
  border-radius: 4px;
  border-left: 4px solid #d32f2f;
`;

const SuccessMessage = styled.div`
  color: #2e7d32;
  font-size: 0.9rem;
  margin-bottom: 10px;
  padding: 8px;
  background: #e8f5e8;
  border-radius: 4px;
  border-left: 4px solid #2e7d32;
`;

const features = [
  {
    icon: "/1.png",
    title: "Schedule Pickups",
    desc: "Easily arrange waste collection"
  },
  {
    icon: "/2.png",
    title: "Track Impact",
    desc: "Monitor your environmental contribution"
  },
  {
    icon: "/3.png",
    title: "Volunteer",
    desc: "Join recycling initiatives"
  }
];


export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await authAPI.login({
        email: formData.email,
        password: formData.password
      });

      setSuccess('Login successful! Redirecting...');
      
      // Store user data in localStorage (optional)
      if (response.user) {
        localStorage.setItem('user', JSON.stringify(response.user));
      }
      if (response.token) {
        localStorage.setItem('token', response.token);
      }

      // Redirect based on user role
      setTimeout(() => {
        if (response.user?.role === 'admin') {
          navigate('/admin/dashboard');
        } else if (response.user?.role === 'volunteer') {
          navigate('/volunteer/dashboard');
        } else {
          navigate('/'); // Default to home
        }
      }, 1500);

    } catch (error) {
      console.error('Login error:', error);
      setError(
        error.response?.data?.message || 
        error.message || 
        'Login failed. Please check your credentials.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container>
      {/* Left */}
      <LeftSection>
        <OverlayBox>
          <Logo>WasteZero</Logo>
          <Title>Join the Recycling Revolution</Title>
          <Desc>
            WasteZero connects volunteers, NGOs, and administrators to schedule pickups, manage recycling opportunities, and make a positive impact on our environment.
          </Desc>
          <FeatureGrid>
            {features.map((f) => (
              <FeatureCard key={f.title}>
                <Icon><img src={f.icon} alt={f.title} style={{ width: "32px", height: "32px" }} /></Icon>
                <FeatureTitle>{f.title}</FeatureTitle>
                <FeatureDesc>{f.desc}</FeatureDesc>
              </FeatureCard>
            ))}
          </FeatureGrid>
        </OverlayBox>
      </LeftSection>

      {/* Right */}
      <RightSection>
        <AuthBox>
          <AuthTabs>
            <Tab active={isLogin} onClick={() => setIsLogin(true)}>Login</Tab>
            <Tab active={!isLogin} onClick={() => setIsLogin(false)}>Register</Tab>
          </AuthTabs>
          <AuthTitle>Login to your account</AuthTitle>
          {error && <ErrorMessage>{error}</ErrorMessage>}
          {success && <SuccessMessage>{success}</SuccessMessage>}
          <form onSubmit={handleSubmit}>
            <Label htmlFor='email'>Email</Label>
            <Input 
              id='email' 
              name='email'
              type='email'
              value={formData.email}
              onChange={handleInputChange}
              placeholder='Enter your Email' 
              required
            />
            <Label htmlFor='password'>Password</Label>
            <Input 
              id='password' 
              name='password'
              type='password' 
              value={formData.password}
              onChange={handleInputChange}
              placeholder='Enter your password' 
              required
            />
            <Forgot>Forgotten Password?</Forgot>
            <LoginButton type="submit" disabled={loading}>
              {loading ? 'Logging in...' : 'Login'}
            </LoginButton>
          </form>
        </AuthBox>
      </RightSection>
    </Container>
  );
}
