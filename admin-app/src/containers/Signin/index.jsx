import React, { useState } from 'react';
import Layout from '../../components/Layout';
import { Container, Form, Row, Col, Button, Alert } from 'react-bootstrap';
import Input from '../../components/UI/Input';
import { login } from '../../actions';
import { useDispatch, useSelector } from 'react-redux';
import { Navigate } from 'react-router';
import { isDemo } from '../../urlConfig';
import { DEMO_ACCOUNTS } from '../../../../shared/demo/accounts.js';

/**
* @author
* @function Signin
**/

const Signin = () => {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const auth = useSelector(state => state.auth);

    const dispatch = useDispatch();

    const userLogin = (e) => {
        e.preventDefault();
        dispatch(login({ email, password }));
    }

    if(auth.authenticate){
        return <Navigate to={`/`} replace />
    }

    return (
        <Layout>
            <Container>
                <Row className="justify-content-center" style={{ marginTop: '32px' }}>
                    <Col md={7} lg={5} className="panel">
                        <h4 style={{ fontWeight: 700, marginBottom: 16 }}>Admin sign in</h4>
                        {isDemo && (
                            <Alert variant="info">
                                Demo admin: <b>{DEMO_ACCOUNTS.admin.email}</b> / <b>{DEMO_ACCOUNTS.admin.password}</b>{' '}
                                <Button size="sm" variant="outline-dark" onClick={() => dispatch(login(DEMO_ACCOUNTS.admin))}>
                                    Log in with it
                                </Button>
                            </Alert>
                        )}
                        {auth.error && <Alert variant="danger">{auth.error}</Alert>}
                        <Form onSubmit={userLogin}>
                            <Input
                                label="Email"
                                placeholder="Email"
                                value={email}
                                type="email"
                                onChange={(e) => setEmail(e.target.value)}
                            />

                            <Input
                                label="Password"
                                placeholder="Password"
                                value={password}
                                type="password"
                                onChange={(e) => setPassword(e.target.value)}
                            />
                            <Button variant="primary" type="submit" className="w-100">
                                Login
                            </Button>
                        </Form>
                    </Col>
                </Row>

            </Container>
        </Layout>
    )

}

export default Signin
