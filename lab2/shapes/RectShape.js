const Shape = require('./Shape');

class RectShape extends Shape {
    show(ctx) {
        const dx = Math.abs(this.xs2 - this.xs1);
        const dy = Math.abs(this.ys2 - this.ys1);
        const x = this.xs1 - dx;
        const y = this.ys1 - dy;
        const width = dx * 2;
        const height = dy * 2;

        ctx.save();
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 2;
        ctx.fillRect(x, y, width, height);
        ctx.strokeRect(x, y, width, height);
        ctx.restore();
    }
}

module.exports = RectShape;