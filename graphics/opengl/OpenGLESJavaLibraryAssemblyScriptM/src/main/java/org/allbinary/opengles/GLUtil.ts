/*
 *
 * AllBinary Open License Version 1
 * Copyright (c) 2011 AllBinary
 * 
 * By agreeing to this license you and any business entity you represent are
 * legally bound to the AllBinary Open License Version 1 legal agreement.
 * 
 * You may obtain the AllBinary Open License Version 1 legal agreement from
 * AllBinary or the root directory of AllBinary's AllBinary Platform repository.
 * 
 * Created By: Travis Berthelot
 *   
 */
// Generated Code Do Not Modify
// package org.allbinary.opengles
// import java.nio.Buffer
// import java.nio.ByteBuffer
// import java.nio.ByteOrder
// import java.nio.FloatBuffer

@global export class GLUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.opengles.GLUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (GLUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); GLUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        GLUtil.jclinitDone = true;
        GLUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: GLUtil | null = null;
    static get instance(): GLUtil | null {
        GLUtil.jclinit();
        return GLUtil.jv_instance;
    }
    static set instance(value: GLUtil | null) {
        GLUtil.jclinit();
        GLUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        GLUtil.jv_instance = new GLUtil().jinit_GLUtil_0();
    }
    BYTES_PER_FLOAT: i32 = 0;
    NULL_FLOAT_BUFFER: JFloatBuffer | null = null;

    jfields_GLUtil(): void {
    this.BYTES_PER_FLOAT = 4;
    this.NULL_FLOAT_BUFFER = jnp(JByteBuffer.allocateDirect(0)).asFloatBuffer();
    }

    jinit_GLUtil_0(): GLUtil {
        super.jinit_JObject_0();
        this.jfields_GLUtil();
        return this;
    }
    

    static getInstance(): GLUtil | null {
        return GLUtil.instance;
    }
    

    makeFloatBuffer3(p_a: f32, p_b: f32, p_c: f32): JFloatBuffer | null {
        if (JThrowable.pending !== null) return null;
        let b: JByteBuffer | null = JByteBuffer.allocateDirect(3 * this.BYTES_PER_FLOAT); if (JThrowable.pending !== null) return null;
        b!.order(JByteOrder.nativeOrder()); if (JThrowable.pending !== null) return null;
        let buffer: JFloatBuffer | null = b!.asFloatBuffer(); if (JThrowable.pending !== null) return null;
        buffer!.put1(p_a); if (JThrowable.pending !== null) return null;
        buffer!.put1(p_b); if (JThrowable.pending !== null) return null;
        buffer!.put1(p_c); if (JThrowable.pending !== null) return null;
        this.position(buffer, 0); if (JThrowable.pending !== null) return null;
        return buffer;
    }
    

    makeFloatBuffer4(p_a: f32, p_b: f32, p_c: f32, p_d: f32): JFloatBuffer | null {
        if (JThrowable.pending !== null) return null;
        let b: JByteBuffer | null = JByteBuffer.allocateDirect(4 * this.BYTES_PER_FLOAT); if (JThrowable.pending !== null) return null;
        b!.order(JByteOrder.nativeOrder()); if (JThrowable.pending !== null) return null;
        let buffer: JFloatBuffer | null = b!.asFloatBuffer(); if (JThrowable.pending !== null) return null;
        buffer!.put1(p_a); if (JThrowable.pending !== null) return null;
        buffer!.put1(p_b); if (JThrowable.pending !== null) return null;
        buffer!.put1(p_c); if (JThrowable.pending !== null) return null;
        buffer!.put1(p_d); if (JThrowable.pending !== null) return null;
        this.position(buffer, 0); if (JThrowable.pending !== null) return null;
        return buffer;
    }
    

    makeFloatBuffer(byteBuffer: JByteBuffer | null): JFloatBuffer | null {
        if (JThrowable.pending !== null) return null;
        let b: JByteBuffer | null = JByteBuffer.allocateDirect(byteBuffer!.limit() * this.BYTES_PER_FLOAT); if (JThrowable.pending !== null) return null;
        b!.order(JByteOrder.nativeOrder()); if (JThrowable.pending !== null) return null;
        let buffer: JFloatBuffer | null = b!.asFloatBuffer(); if (JThrowable.pending !== null) return null;
        let unsigned: i32 = 0;
        let v: f32 = 0.0;
        while ((byteBuffer!.hasRemaining()) && JThrowable.pending === null) {
            { const jt = ((<i32>(byteBuffer!.get0()))) & 0xFF; if (JThrowable.pending !== null) return null; unsigned = jt; }; if (JThrowable.pending !== null) return null;
            v = ((<f32>(unsigned))) / (<f32>255.0); if (JThrowable.pending !== null) return null;
            buffer!.put1(v); if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        this.position(buffer, 0); if (JThrowable.pending !== null) return null;
        return buffer;
    }
    

    position(buffer: JBuffer | null, newPosition: i32): JBuffer | null {
        if (JThrowable.pending !== null) return null;
        return buffer!.position1(newPosition);
    }
    

    rotateUVs(uvs: StaticArray<f32> | null, angleDegrees: f32, pivotU: f32, pivotV: f32): void {
        if (JThrowable.pending !== null) return;
        let angleRad: f64 = JMath.toRadians((<f64>(angleDegrees))); if (JThrowable.pending !== null) return;
        let cosA: f64 = JMath.cos(angleRad); if (JThrowable.pending !== null) return;
        let sinA: f64 = JMath.sin(angleRad); if (JThrowable.pending !== null) return;
        for (let i: i32 = 0; i < uvs!.length; i += 2) {
            let u: f32 = JArrays.get(uvs, i); if (JThrowable.pending !== null) return;
            let v: f32 = JArrays.get(uvs, i + 1); if (JThrowable.pending !== null) return;
            let du: f32 = u - pivotU;
            let dv: f32 = v - pivotV;
            let ru: f32 = (<f32>(((<f64>(du)) * cosA - (<f64>(dv)) * sinA))) + pivotU;
            let rv: f32 = (<f32>(((<f64>(du)) * sinA + (<f64>(dv)) * cosA))) + pivotV;
            JArrays.put(uvs, i, ru); if (JThrowable.pending !== null) return;
            JArrays.put(uvs, i + 1, rv); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
}

