
// import { Grid } from '@mui/material';

// //components
// import Banner from '../banner/Banner';
// import Categories from './Categories';
// import Posts from './post/Posts';

// const Home = () => {

//     return (
//         <>
//             <Banner />
//             <Grid container>
//                 <Grid item lg={2} xs={12} sm={2}>
//                     <Categories />
//                 </Grid>
//                 <Grid container item xs={12} sm={10} lg={10}>
//                     <Posts />
//                 </Grid>
//             </Grid>
//         </>
//     )
// }

// export default Home;
import { Grid, Box, styled } from '@mui/material';

// components
import Banner from '../banner/Banner';
import Categories from './Categories';
import Posts from './post/Posts';

const PageWrapper = styled(Box)`
    width: 100%;
    margin: 0 auto;
`;

const Home = () => {
    return (
        <PageWrapper>
            <Banner />
            <Categories />
            <Box sx={{ width: '100%', padding: '20px' }}>
                <Posts />
            </Box>
        </PageWrapper>
    );
};

export default Home;
