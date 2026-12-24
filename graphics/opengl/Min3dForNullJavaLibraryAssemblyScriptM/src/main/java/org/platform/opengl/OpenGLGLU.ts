// Generated Code Do Not Modify
// package org.platform.opengl
// import javax.microedition.khronos.opengles.GL10

@global export class OpenGLGLU extends JObject {

    jclassName(): string {
        return "org.platform.opengl.OpenGLGLU";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (OpenGLGLU.jclinitDone) return;
        const jsaved = JThrowable.take(); OpenGLGLU.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        OpenGLGLU.jclinitDone = true;
        OpenGLGLU.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: OpenGLGLU | null = null;
    static get instance(): OpenGLGLU | null {
        OpenGLGLU.jclinit();
        return OpenGLGLU.jv_instance;
    }
    static set instance(value: OpenGLGLU | null) {
        OpenGLGLU.jclinit();
        OpenGLGLU.jv_instance = value;
    }
    static jclinit_instance(): void {
        OpenGLGLU.jv_instance = new OpenGLGLU().jinit_OpenGLGLU_0();
    }

    jinit_OpenGLGLU_0(): OpenGLGLU {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): OpenGLGLU | null {
        return OpenGLGLU.instance;
    }
    

    gluLookAt(gl: GL10 | null, eyeX: f32, eyeY: f32, eyeZ: f32, centerX: f32, centerY: f32, centerZ: f32, upX: f32, upY: f32, upZ: f32): void {
        if (JThrowable.pending !== null) return;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return; }
    }
    

    gluProject(gl: GL10 | null, objX: f32, objY: f32, objZ: f32, model: StaticArray<f32> | null, modelOffset: i32, project: StaticArray<f32> | null, projectOffset: i32, view: StaticArray<i32> | null, viewOffset: i32, win: StaticArray<f32> | null, winOffset: i32): i32 {
        if (JThrowable.pending !== null) return 0;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return 0; }
        return 0;
    }
    

    gluUnProject(gl: GL10 | null, winX: f32, winY: f32, winZ: f32, model: StaticArray<f32> | null, modelOffset: i32, project: StaticArray<f32> | null, projectOffset: i32, view: StaticArray<i32> | null, viewOffset: i32, obj: StaticArray<f32> | null, objOffset: i32): i32 {
        if (JThrowable.pending !== null) return 0;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return 0; }
        return 0;
    }
    

    glFrustumf(gl: GL10 | null, lt: f32, rt: f32, btm: f32, top: f32, zNear: f32, zFar: f32): void {
        if (JThrowable.pending !== null) return;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return; }
    }
}

