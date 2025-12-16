const express = require('express');
const router = express.Router();
const User = require('../models/user');

// new
router.get('/new', (req, res) => {
  const formData = req.session.formData || {};
  const errors = req.session.errors || {};
  delete req.session.formData;
  delete req.session.errors;
  res.render('new', { formData, errors });
});

// CREATE
router.post('/', async (req, res) => {
  console.log(req.body);
  try {
    const user = await User.create(req.body);
    req.session.lastCreatedUser = user._id;
    res.redirect('/users');
  } catch (err) {
    console.log(err);
    req.session.formData = req.body;
    req.session.errors = err.errors || {};
    res.redirect('/users/new');
  }
});

// READ ALL
router.get('/', async (req, res) => {
  const users = await User.find();
  res.render('users', { users });
});

// EDIT
router.get('/:id/edit', async (req, res) => {
  const user = await User.findById(req.params.id);
  res.render('edit', { user, errors: {} });
});

// READ ONE
router.get('/:id', async (req, res) => {
  const user = await User.findById(req.params.id);
  res.render('userInfo', { user });
});

// UPDATE
router.post('/:id', async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.params.id, req.body);
    res.redirect('/users');
  } catch (err) {
    const user = await User.findById(req.params.id);
    res.render('edit', { user, errors: err.errors });
  }
});

// DELETE
router.post('/:id/delete', async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.redirect('/users');
});

  
module.exports = router;