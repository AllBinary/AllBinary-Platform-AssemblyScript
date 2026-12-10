// Generated Code Do Not Modify
// package org.allbinary.animation

@global export class PolygonRasterizer extends JObject {

    jclassName(): string {
        return "org.allbinary.animation.PolygonRasterizer";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (PolygonRasterizer.jclinitDone) return;
        PolygonRasterizer.jclinitDone = true;
        PolygonRasterizer.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: PolygonRasterizer | null = null;
    static get instance(): PolygonRasterizer | null {
        PolygonRasterizer.jclinit();
        return PolygonRasterizer.jv_instance;
    }
    static set instance(value: PolygonRasterizer | null) {
        PolygonRasterizer.jclinit();
        PolygonRasterizer.jv_instance = value;
    }
    static jclinit_instance(): void {
        PolygonRasterizer.jv_instance = new PolygonRasterizer().jinit_PolygonRasterizer_0();
    }

    jinit_PolygonRasterizer_0(): PolygonRasterizer {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): PolygonRasterizer | null {
        return PolygonRasterizer.instance;
    }
    

    getPixelBuffer(svgPath: string | null, pathX: StaticArray<i32> | null, pathY: StaticArray<i32> | null, pixelBuffer: StaticArray<i32> | null, width: i32, height: i32): StaticArray<i32> | null {
        let pointCount: i32 = PathParser.parsePath(svgPath, pathX, pathY, pathX!.length); if (JThrowable.pending !== null) return null;
        for (let i: i32 = 0; i < pixelBuffer!.length; i++) {
            pixelBuffer![i] = (<i32><u32>0xFFFFFFFF);
        }
        PolygonRasterizer.getInstance()!.fillPolygon(pathX, pathY, pointCount, pixelBuffer, width, height, (<i32><u32>0xFFFF00FF)); if (JThrowable.pending !== null) return null;
        return pixelBuffer;
    }
    

    fillPolygon(polyX: StaticArray<i32> | null, polyY: StaticArray<i32> | null, numPoints: i32, buffer: StaticArray<i32> | null, width: i32, height: i32, colorRGB: i32): void {
        if (numPoints < 3) {
            return;
        }
        let fixedPoint: FixedPoint | null = FixedPoint.getInstance(); if (JThrowable.pending !== null) return;
        let x: StaticArray<i32> | null = new StaticArray<i32>(numPoints);
        let y: StaticArray<i32> | null = new StaticArray<i32>(numPoints);
        let minY: i32 = height;
        let maxY: i32 = 0;
        for (let i: i32 = 0; i < numPoints; i++) {
            x![i] = fixedPoint!.toInt(polyX![i]); if (JThrowable.pending !== null) return;
            y![i] = fixedPoint!.toInt(polyY![i]); if (JThrowable.pending !== null) return;
            if (y![i] < minY) {
                minY = y![i];
            }
            if (y![i] > maxY) {
                maxY = y![i];
            }
        } if (JThrowable.pending !== null) return;
        if (minY < 0) {
            minY = 0;
        }
        if (maxY >= height) {
            maxY = height - 1;
        }
        let scanlineX: StaticArray<i32> | null = new StaticArray<i32>(numPoints);
        for (let scanY: i32 = minY; scanY <= maxY; scanY++) {
            let intersectCount: i32 = 0;
            for (let i: i32 = 0; i < numPoints; i++) {
                let next: i32 = (i + 1) % numPoints;
                let x1: i32 = x![i];
                let y1: i32 = y![i];
                let x2: i32 = x![next];
                let y2: i32 = y![next];
                if ((y1 < scanY && y2 >= scanY) || (y2 < scanY && y1 >= scanY)) {
                    if (y2 != y1) {
                        let interX: i32 = x1 + (scanY - y1) * (x2 - x1) / (y2 - y1);
                        scanlineX![intersectCount++] = interX;
                    }
                }
            }
            for (let i: i32 = 0; i < intersectCount - 1; i++) {
                for (let j: i32 = i + 1; j < intersectCount; j++) {
                    if (scanlineX![i] > scanlineX![j]) {
                        let temp: i32 = scanlineX![i];
                        scanlineX![i] = scanlineX![j];
                        scanlineX![j] = temp;
                    }
                }
            }
            for (let i: i32 = 0; i < intersectCount; i += 2) {
                if (i + 1 >= intersectCount) {
                    break;
                }
                let startX: i32 = scanlineX![i];
                let endX: i32 = scanlineX![i + 1];
                if (startX < 0) {
                    startX = 0;
                }
                if (endX >= width) {
                    endX = width - 1;
                }
                let rowOffset: i32 = scanY * width;
                for (let pixelX: i32 = startX; pixelX <= endX; pixelX++) {
                    buffer![rowOffset + pixelX] = colorRGB;
                }
            }
        }
    }
    

    main(args: StaticArray<string | null> | null): void {
        let width: i32 = 100;
        let height: i32 = 100;
        let pathX: StaticArray<i32> | null = new StaticArray<i32>(200);
        let pathY: StaticArray<i32> | null = new StaticArray<i32>(200);
        let pixelBuffer: StaticArray<i32> | null = new StaticArray<i32>(width * height);
        let svgPath: string | null = "M 32.139812,81.554575 14.450128,74.294372 V 50.000034 25.705697 l 17.73231,-7.268329 C 41.935209,14.439788 49.953112,11.168898 50,11.168723 c 0.04689,-1.74e-4 8.064791,3.270238 17.817562,7.267583 l 17.73231,7.267899 V 50 74.295795 l -17.73231,7.2679 c -9.752771,3.997344 -17.789855,7.264116 -17.860188,7.259492 -0.07033,-0.0046 -8.088235,-3.275499 -17.817562,-7.268612 z";
        PolygonRasterizer.getInstance()!.getPixelBuffer(svgPath, pathX, pathY, pixelBuffer, width, height); if (JThrowable.pending !== null) return;
    }
}

