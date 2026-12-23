const Shape = require('./Shape');

class LineShape extends Shape {
    show(ctx) {
        ctx.save();
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(this.xs1, this.ys1);
        ctx.lineTo(this.xs2, this.ys2);
        ctx.stroke();
        ctx.restore();
    }
}

module.exports = LineShape;