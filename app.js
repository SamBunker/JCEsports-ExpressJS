app.get('/', (req, res) => {
    const isLoggedIn = req.session.user ? true : false;
    res.render('index', { isLoggedIn });
});
