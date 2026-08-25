const router = require("express").Router()
const authController = require("../controllers/authController")

router.get('/', (req,res) => {
    res.send("Api working....")
})

router.get('/google' ,authController.googleAuth )

module.exports = router