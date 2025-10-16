import { Box, styled, Typography, Link } from '@mui/material';
import { GitHub, Instagram, Email } from '@mui/icons-material';

const Banner = styled(Box)`
    background-image: url(https://static.vecteezy.com/system/resources/previews/006/852/804/original/abstract-blue-background-simple-design-for-your-website-free-vector.jpg);
    width: 100%;
    height: 50vh;
    background-position: left 0px bottom 0px;
    background-size: cover;
`;

const Wrapper = styled(Box)`
    padding: 20px;
    & > h3, & > h5 {
        margin-top: 50px;
    }
`;

const Text = styled(Typography)`
    color: #878787;
`;

const About = () => {
    return (
        <Box>
            <Banner />
            <Wrapper>
                <Typography variant="h3" component="h1" sx={{ fontWeight: 'bold' }}>
                    Hello, I'm Ayushi Krishna — Crafting Code with Passion
                </Typography>

                <Text variant="h5">
                    I'm a passionate learner diving into the world of software development.  
                    Excited to build projects, improve my skills, and grow every day.<br />
                    If you'd like, you can check out some of my projects here
                    <Box component="span" style={{ marginLeft: 5 }}>
                        <Link href="https://github.com/kunaltyagi9" color="inherit" target="_blank">
                            <GitHub />
                        </Link>
                    </Box>
                </Text>

                <Text variant="h5">
                    Need something built or simply want to have chat? Reach out to me on
                    <Box component="span" style={{ marginLeft: 5 }}>
                        <Link href="https://www.instagram.com/aayushi._krishna/" color="inherit" target="_blank">
                            <Instagram />
                        </Link>
                    </Box>  
                    or send me an Email{' '}
                    <Link href="mailto:ayushikrishna1199@gmail.com?Subject=This is a subject" target="_blank" color="inherit">
                        <Email />
                    </Link>.
                </Text>
            </Wrapper>
        </Box>
    )
}

export default About;
