
// import { Button, Table, TableHead, TableRow, TableCell, TableBody, styled } from '@mui/material';
// import { Link, useSearchParams } from 'react-router-dom';

// import { categories } from '../../constants/data';

// const StyledTable = styled(Table)`
//     border: 1px solid rgba(224, 224, 224, 1);
// `;
    
// const StyledButton = styled(Button)`
//     margin: 20px;
//     width: 85%;
//     background: #6495ED;
//     color: #fff;
//     text-decoration: none;
// `;
    
// const StyledLink = styled(Link)`
//     text-decoration: none;
//     color: inherit;
// `;

// const Categories = () => {
//     const [searchParams] = useSearchParams();
//     const category = searchParams.get('category');
    
//     return (
//         <>
//             <Link to={`/create?category=${category || ''}`} style={{ textDecoration: 'none' }}>
//                 <StyledButton variant="contained">Create Blog</StyledButton>
//             </Link>
            
//             <StyledTable>
//                 <TableHead>
//                     <TableRow>
//                         <TableCell>
//                             <StyledLink to={"/"}>
//                                 All Categories
//                             </StyledLink>
//                         </TableCell>
//                     </TableRow>
//                 </TableHead>
//                 <TableBody>
//                     {
//                         categories.map(category => (
//                             <TableRow key={category.id}>
//                                 <TableCell>
//                                     <StyledLink to={`/?category=${category.type}`}>
//                                         {category.type}
//                                     </StyledLink>
//                                 </TableCell>
//                             </TableRow>
//                         ))
//                     }
//                 </TableBody>
//             </StyledTable>
//         </>
//     )
// }

// export default Categories;
import { Button, Box, styled } from '@mui/material';
import { Link, useSearchParams } from 'react-router-dom';
import { categories } from '../../constants/data';

const StyledButton = styled(Button)`
    margin: 15px auto;
    display: block;
    width: 200px;
    background: #6495ED;
    color: #fff;
    font-weight: bold;
`;

const CategoryBar = styled(Box)`
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 30px;
    flex-wrap: wrap;
    width: 100%;
    padding: 15px 0;
    background: #f4f4f4;
    border-bottom: 1px solid #ddd;
`;

const CategoryLink = styled(Link)`
    padding: 10px 20px;
    border-radius: 25px;
    background: #e0e0e0;
    color: #333;
    font-weight: 500;
    text-decoration: none;
    transition: all 0.3s ease;

    &:hover {
        background: #6495ED;
        color: #fff;
    }
`;

const Categories = () => {
    const [searchParams] = useSearchParams();
    const category = searchParams.get('category');

    return (
        <>
            {/* Create Button */}
            <Link to={`/create?category=${category || ''}`} style={{ textDecoration: 'none' }}>
                <StyledButton variant="contained">Create Blog</StyledButton>
            </Link>

            {/* Full-width Horizontal Categories */}
            <CategoryBar>
                <CategoryLink to="/">All</CategoryLink>
                {categories.map(cat => (
                    <CategoryLink key={cat.id} to={`/?category=${cat.type}`}>
                        {cat.type}
                    </CategoryLink>
                ))}
            </CategoryBar>
        </>
    );
};

export default Categories;
