// import { useEffect, useState } from 'react';

// import { Grid, Box } from '@mui/material';
// import { Link, useSearchParams } from 'react-router-dom';

// // import { getAllPosts } from '../../../service/api';
// import { API } from '../../../service/api';

// //components
// import Post from './Post';

// const Posts = () => {
//     const [posts, getPosts] = useState([]);
    
//     const [searchParams] = useSearchParams();
//     const category = searchParams.get('category');

//     // useEffect(() => {
//     //     const fetchData = async () => { 
//     //         let response = await API.getAllPosts({ category : category || '' });
//     //         if (response.isSuccess) {
//     //             getPosts(response.data);
//     //         }
//     //     }
//     //     fetchData();
//     // }, [category]);
//             useEffect(() => {
//     const fetchData = async () => {
//         console.log('Fetching posts for category:', category);
//         let response = await API.getAllPosts({ category: category || '' });
//         console.log('Fetched posts:', response.data);
//         if (response.isSuccess) {
//             getPosts(response.data);
//         }
//     };
//     fetchData();
//      }, [category]);
//     return (
//         <>
//             {
//                 posts?.length ? posts.map(post => (
//                     <Grid item lg={3} sm={4} xs={12} key={post._id}>
//                         <Link style={{textDecoration: 'none', color: 'inherit'}} to={`/details/${post._id}`}>
//                             <Post post={post} />
//                         </Link>
//                     </Grid>
//                 )) : <Box style={{color: '878787', margin: '30px 80px', fontSize: 18}}>
//                         No data is available for selected category
//                     </Box>
//             }
//         </>
//     )
// }

// export default Posts;
import { useEffect, useState } from 'react';
import { Grid, Box, Typography, styled } from '@mui/material';
import { Link, useSearchParams } from 'react-router-dom';
import { API } from '../../../service/api';

// components
import Post from './Post';

const Wrapper = styled(Box)`
    width: 100%;
    padding: 20px 40px;
`;

const NoData = styled(Typography)`
    color: #878787;
    margin: 50px auto;
    font-size: 20px;
    text-align: center;
`;

const PostGrid = styled(Grid)`
    justify-content: center; /* ensures grid items stay centered */
`;

const PostItem = styled(Grid)`
    display: flex;
    justify-content: center;
`;

const Posts = () => {
    const [posts, getPosts] = useState([]);
    const [searchParams] = useSearchParams();
    const category = searchParams.get('category');

    useEffect(() => {
        const fetchData = async () => {
            console.log('Fetching posts for category:', category);
            let response = await API.getAllPosts({ category: category || '' });
            console.log('Fetched posts:', response.data);
            if (response.isSuccess) {
                getPosts(response.data);
            }
        };
        fetchData();
    }, [category]);

    return (
        <Wrapper>
            {posts?.length ? (
                <PostGrid container spacing={3}>
                    {posts.map(post => (
                        <PostItem item lg={3} md={4} sm={6} xs={12} key={post._id}>
                            <Link
                                style={{ textDecoration: 'none', color: 'inherit', width: '100%' }}
                                to={`/details/${post._id}`}
                            >
                                <Post post={post} />
                            </Link>
                        </PostItem>
                    ))}
                </PostGrid>
            ) : (
                <NoData>No data is available for selected category</NoData>
            )}
        </Wrapper>
    );
};

export default Posts;
