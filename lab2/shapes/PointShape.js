const Shape = require('./Shape');

class PointShape extends Shape {
    show(ctx) {
        ctx.save();
        ctx.fillStyle = '#000000';
        ctx.beginPath();
        ctx.arc(this.xs2, this.ys2, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
}

module.exports = PointShape;