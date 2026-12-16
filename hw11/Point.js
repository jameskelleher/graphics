// A small immutable 3D point/vector class.
// Every operation returns a new Point; nothing is modified in place.
// For 2D work, just leave z at its default of 0.

class Point {
    constructor(x = 0, y = 0, z = 0) {
        this.x = x;
        this.y = y;
        this.z = z;
    }

    // Build from an array like [x, y, z]
    static from([x = 0, y = 0, z = 0]) {
        return new Point(x, y, z);
    }

    // Sum of weight * point, e.g. for evaluating a spline:
    //   Point.combine([w0, w1, w2, w3], [A, B, C, D])
    static combine(weights, points) {
        return points.reduce(
            (sum, p, i) => sum.add(p.scale(weights[i])),
            new Point()
        );
    }

    add(p)   { return new Point(this.x + p.x, this.y + p.y, this.z + p.z); }
    sub(p)   { return new Point(this.x - p.x, this.y - p.y, this.z - p.z); }
    scale(s) { return new Point(this.x * s, this.y * s, this.z * s); }
    neg()    { return this.scale(-1); }

    dot(p) { return this.x * p.x + this.y * p.y + this.z * p.z; }

    cross(p) {
        return new Point(
            this.y * p.z - this.z * p.y,
            this.z * p.x - this.x * p.z,
            this.x * p.y - this.y * p.x
        );
    }

    length() { return Math.hypot(this.x, this.y, this.z); }

    distanceTo(p) { return this.sub(p).length(); }

    normalize() {
        const len = this.length();
        return len === 0 ? new Point() : this.scale(1 / len);
    }

    // Linear interpolation: t = 0 gives this, t = 1 gives p
    lerp(p, t) {
        return this.scale(1 - t).add(p.scale(t));
    }

    equals(p, epsilon = 1e-9) {
        return Math.abs(this.x - p.x) <= epsilon &&
               Math.abs(this.y - p.y) <= epsilon &&
               Math.abs(this.z - p.z) <= epsilon;
    }

    toArray() { return [this.x, this.y, this.z]; }

    toString() { return `Point(${this.x}, ${this.y}, ${this.z})`; }

    // Makes destructuring and spreading work:
    //   const [x, y, z] = point;
    //   m.move(...point);
    *[Symbol.iterator]() {
        yield this.x;
        yield this.y;
        yield this.z;
    }
}