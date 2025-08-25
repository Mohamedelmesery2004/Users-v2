
module.exports=(fn) => async(req, res, next) => {
    return fn(req, res, next).catch(error => next(error));
};