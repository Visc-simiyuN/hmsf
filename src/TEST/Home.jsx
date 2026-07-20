import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Grid,
  Paper,
  Box,
  TextField,
  CardActions,
  CardContent,
  Card,
  Avatar,
  Autocomplete,
  Dialog,
  DialogContent,
} from "@mui/material";
import styled from "@emotion/styled";
import { ArrowLeft } from "@mui/icons-material";
import { replace, useLocation, useNavigate } from "react-router";

const Home = () => {
  const [openSignUp, setOpenSignup] = useState(false);
  const [content, setContent] = useState(null);

  const handleClose = () => {
    setOpenSignup(false);
    setContent(null);
  };

  const handleSignUp = () => {
    setContent(<SignUpPage handleClose={handleClose} />);
    setOpenSignup(true);
  };

  const handleSignin = () => {
    setContent(<LoginPage handleClose={handleClose} setContent={setContent} />);
    setOpenSignup(true);
  };

  return (
    <div>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" style={{ flexGrow: 1 }}>
            ERP System
          </Typography>
          <Button color="inherit" onClick={handleSignin}>
            Sign In
          </Button>
          <Button color="inherit" onClick={handleSignUp}>
            Sign up
          </Button>
        </Toolbar>
      </AppBar>
      <Container>
        <Box my={4}>
          <Typography variant="h4" gutterBottom>
            Welcome to Our ERP System
          </Typography>
          <Grid container spacing={3}>
            <Grid item xs={12} md={4}>
              <Paper elevation={3} style={{ padding: "16px" }}>
                <Typography variant="h5" gutterBottom>
                  Services
                </Typography>
                <Typography>
                  We offer a wide range of services to help you manage your
                  business efficiently.
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} md={4}>
              <Paper elevation={3} style={{ padding: "16px" }}>
                <Typography variant="h5" gutterBottom>
                  Goods
                </Typography>
                <Typography>
                  Explore our extensive catalog of goods available for purchase.
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} md={4}>
              <Paper elevation={3} style={{ padding: "16px" }}>
                <Typography variant="h5" gutterBottom>
                  Contacts
                </Typography>
                <Typography>
                  Get in touch with us for any queries or support.
                </Typography>
              </Paper>
            </Grid>
          </Grid>
        </Box>
      </Container>
      <Dialog
        open={openSignUp}
        onClose={() => setOpenSignup(false)}
        fullWidth
        maxWidth={"md"}
      >
        <DialogContent>{content}</DialogContent>
      </Dialog>
    </div>
  );
};

export default Home;

const LoginPage = (props) => {

    const navigate = useNavigate();
  const options = ["Admin", "Employee",];
  const { handleClose, setContent } = props;
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    navigate('/dashboard', {replace:true})
  };

  return (
    <Container maxWidth="sm">
      <Typography variant="h4" component="h1" gutterBottom>
        Login
      </Typography>
      <form onSubmit={handleLogin}>
        <Typography color={'error'}>
            email: any, password: admin
        </Typography>
        <Autocomplete
          options={options}
          disablePortal
          renderInput={(params) => (
            <TextField {...params} label="User type" fullWidth />
          )}
        />
        <TextField
          label="Email"
          variant="outlined"
          margin="normal"
          fullWidth
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <TextField
          label="Password"
          type="password"
          variant="outlined"
          margin="normal"
          fullWidth
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <Button
          type="submit"
          variant="contained"
          color="primary"
          fullWidth
          style={{ marginTop: "16px" }}
        >
          Login
        </Button>
        <Grid container justifyContent="flex-end" mt={2}>
          <Grid item>
            <Button onClick={() => setContent(<PasswordResetPage />)}>
              Reset Password
            </Button>
          </Grid>
        </Grid>
        <Grid container justifyContent="flex-end" mt={2}>
          <Grid item>
            <Button
              color="error"
              variant="contained"
              onClick={() => handleClose()}
            >
              close
            </Button>
          </Grid>
        </Grid>
      </form>
    </Container>
  );
};

const SignUpPage = (props) => {
  const { handleClose } = props;

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSignUp = (e) => {
    e.preventDefault();
    // Handle sign-up logic here
    console.log("Email:", email);
    console.log("Password:", password);
  };

  return (
    <Container maxWidth="sm">
      <Box my={4}>
        <Typography variant="h4" component="h1" gutterBottom>
          Sign Up
        </Typography>
        <form onSubmit={handleSignUp}>
          <TextField
            label="Email"
            variant="outlined"
            margin="normal"
            fullWidth
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <TextField
            label="Password"
            type="password"
            variant="outlined"
            margin="normal"
            fullWidth
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <TextField
            label="Confirm Password"
            type="password"
            variant="outlined"
            margin="normal"
            fullWidth
            required
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
          <Box mt={2}>
            <Button type="submit" variant="contained" color="primary" fullWidth>
              Sign Up
            </Button>
          </Box>
        </form>
        <Grid container justifyContent="flex-end" mt={2}>
          <Grid item>
            <Button
              color="error"
              variant="contained"
              onClick={() => handleClose()}
            >
              close
            </Button>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
};

const ContactUsPage = () => {
  return (
    <Container maxWidth="md">
      <Box my={4}>
        <Typography variant="h4" component="h1" gutterBottom>
          Contact Us
        </Typography>
        <Paper elevation={3} style={{ padding: "20px", marginBottom: "20px" }}>
          <Typography variant="h6" component="h2" gutterBottom>
            Schoolhub
          </Typography>
          <Typography variant="body1">
            123 School Street
            <br />
            Nairobi, Kenya
            <br />
            Phone: +254 700 000 000
            <br />
            Email: info@schoolname.ac.ke
          </Typography>
        </Paper>
        <Typography variant="h6" component="h2" gutterBottom>
          Send us a Message
        </Typography>
        <form>
          <TextField
            label="Your Name"
            variant="outlined"
            margin="normal"
            fullWidth
            required
          />
          <TextField
            label="Your Email"
            variant="outlined"
            margin="normal"
            fullWidth
            required
          />
          <TextField
            label="Subject"
            variant="outlined"
            margin="normal"
            fullWidth
            required
          />
          <TextField
            label="Message"
            variant="outlined"
            margin="normal"
            fullWidth
            required
            multiline
            rows={4}
          />
          <Box mt={2}>
            <Button variant="contained" color="primary" type="submit">
              Send
            </Button>
          </Box>
        </form>
      </Box>
    </Container>
  );
};

const useStyles = styled((theme) => ({
  root: {
    padding: theme.spacing(4),
  },
  heading: {
    marginBottom: theme.spacing(4),
  },
  paper: {
    padding: theme.spacing(3),
    marginBottom: theme.spacing(4),
  },
  avatar: {
    width: theme.spacing(12),
    height: theme.spacing(12),
    marginBottom: theme.spacing(2),
  },
}));

const teamMembers = [
  {
    name: "Alice Johnson",
    role: "CEO & Founder",
    description:
      "Alice is the driving force behind our company. With over a decade of experience in the industry, she is committed to innovation and excellence.",
    avatar: "https://example.com/alice.jpg",
  },
  {
    name: "Bob Smith",
    role: "Chief Technology Officer",
    description:
      "Bob is our tech genius. He leads our development team with a focus on cutting-edge technology and user-centric solutions.",
    avatar: "https://example.com/bob.jpg",
  },
  // Add more team members here
];

const AboutUs = () => {
  return (
    <Container>
      <Typography variant="h2" component="h1" align="center" mt={2}>
        About Us
      </Typography>

      <Paper elevation={3} sx={{ padding: 2, mt: 2 }}>
        <Typography variant="h4" component="h2">
          Our Story
        </Typography>
        <Typography variant="body1" paragraph>
          Our company was founded with a vision to create innovative solutions
          that enhance the way people live and work. With a passionate team of
          professionals, we are committed to delivering the highest quality
          products and services to our customers.
        </Typography>
        <Typography variant="body1" paragraph>
          Over the years, we have grown from a small startup to a leading player
          in the industry, thanks to our dedication to excellence and customer
          satisfaction. Our journey has been fueled by the belief that anything
          is possible with hard work, creativity, and a customer-first approach.
        </Typography>
      </Paper>

      <Typography variant="h4" component="h2" align="center" mt={3}>
        Meet Our Team
      </Typography>

      <Grid container spacing={4} mt={1}>
        {teamMembers.map((member, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Paper elevation={3} sx={{ padding: 2 }}>
              <Avatar src={member.avatar} alt={member.name} />
              <Typography variant="h5" component="h3">
                {member.name}
              </Typography>
              <Typography variant="subtitle1" color="textSecondary">
                {member.role}
              </Typography>
              <Typography variant="body1">{member.description}</Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

const pricingPlans = [
  {
    title: "30-Day Free Trial",
    price: "Free",
    features: [
      "Full access to all features",
      "No credit card required",
      "Cancel anytime",
    ],
  },
  {
    title: "Plus",
    price: "$9.99/month",
    features: ["All Free Trial features", "Priority support", "50 GB storage"],
  },
  {
    title: "Premium",
    price: "$19.99/month",
    features: [
      "All Plus features",
      "Unlimited storage",
      "Custom branding",
      "Advanced analytics",
    ],
  },
  {
    title: "Pro",
    price: "$29.99/month",
    features: [
      "All Premium features",
      "Dedicated account manager",
      "24/7 support",
      "Custom integrations",
    ],
  },
];

const PricingPage = () => {
  return (
    <Container>
      <Typography variant="h2" component="h1" align="center" mt={2}>
        Schoolhub Pricing
      </Typography>
      <Typography variant="h6" component="p" align="center" paragraph mt={4}>
        Choose the plan that's right for you and start your educational journey
        with Schoolhub today.
      </Typography>
      <Grid container spacing={3}>
        {pricingPlans.map((plan, index) => (
          <Grid item xs={12} sm={6} md={3} lg={3} key={index}>
            <Card elevation={2}>
              <CardContent>
                <Typography variant="h5" component="h2" gutterBottom>
                  {plan.title}
                </Typography>
                <Typography
                  variant="h6"
                  component="p"
                  color="primary"
                  gutterBottom
                >
                  {plan.price}
                </Typography>
                <ul>
                  {plan.features.map((feature, idx) => (
                    <li key={idx}>
                      <Typography variant="body2" component="p">
                        {feature}
                      </Typography>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardActions>
                <Button variant="contained" color="primary" fullWidth>
                  Select
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

const PasswordResetPage = () => {
  const [step, setStep] = useState(1);
  const [emailOrPhone, setEmailOrPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const handleSendOTP = () => {
    // Logic to send OTP to email or phone
    console.log("OTP sent to:", emailOrPhone);
    setStep(2);
  };

  const handleVerifyOTP = () => {
    // Logic to verify OTP
    console.log("OTP verified:", otp);
    setStep(3);
  };

  const handleResetPassword = () => {
    // Logic to reset password
    console.log("Password reset to:", newPassword);
  };

  return (
    <Container maxWidth="sm">
      <Box my={4}>
        <Typography variant="h4" component="h1" gutterBottom>
          Reset Password
        </Typography>
        {step === 1 && (
          <Box>
            <TextField
              label="Email or Phone"
              variant="outlined"
              margin="normal"
              fullWidth
              required
              value={emailOrPhone}
              onChange={(e) => setEmailOrPhone(e.target.value)}
            />
            <Button
              variant="contained"
              color="primary"
              fullWidth
              onClick={handleSendOTP}
            >
              Send OTP
            </Button>
          </Box>
        )}
        {step === 2 && (
          <Box>
            <TextField
              label="Enter OTP"
              variant="outlined"
              margin="normal"
              fullWidth
              required
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />
            <Button
              variant="contained"
              color="primary"
              fullWidth
              onClick={handleVerifyOTP}
            >
              Verify OTP
            </Button>
          </Box>
        )}
        {step === 3 && (
          <Box>
            <TextField
              label="New Password"
              type="password"
              variant="outlined"
              margin="normal"
              fullWidth
              required
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
            <Button
              variant="contained"
              color="primary"
              fullWidth
              onClick={handleResetPassword}
            >
              Reset Password
            </Button>
          </Box>
        )}
        <Grid container justifyContent="flex-end" mt={2}>
          <Grid item>
            <Button
              variant="text"
              onClick={() => setStep(1)}
              startIcon={<ArrowLeft />}
            >
              Start Over
            </Button>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
};
