// Generated Code Do Not Modify
// package org.allbinary.graphics.opengles

@global export class RenderQualityStrings extends JObject {

    jclassName(): string {
        return "org.allbinary.graphics.opengles.RenderQualityStrings";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (RenderQualityStrings.jclinitDone) return;
        const jsaved = JThrowable.take(); RenderQualityStrings.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        RenderQualityStrings.jclinitDone = true;
        RenderQualityStrings.jclinit_INSTANCE(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_INSTANCE: RenderQualityStrings | null = null;
    static get INSTANCE(): RenderQualityStrings | null {
        RenderQualityStrings.jclinit();
        return RenderQualityStrings.jv_INSTANCE;
    }
    static set INSTANCE(value: RenderQualityStrings | null) {
        RenderQualityStrings.jclinit();
        RenderQualityStrings.jv_INSTANCE = value;
    }
    static jclinit_INSTANCE(): void {
        RenderQualityStrings.jv_INSTANCE = new RenderQualityStrings().jinit_RenderQualityStrings_0();
    }
    JOGL: string | null = null;
    DETAIL: string | null = null;
    CAMERA_BACK: string | null = null;
    CAR_GLOW: string | null = null;
    SAMPLER: string | null = null;
    LIGHT_POSITION: string | null = null;
    LIGHT_COLOR: string | null = null;
    CAMERA_POSITION: string | null = null;
    DIMENSION_SEPARATOR: string | null = null;
    BEGIN_METHOD: string | null = null;
    LINKED_PROGRAM: string | null = null;
    SHADER_LABEL: string | null = null;
    CREATE_METHOD: string | null = null;
    LINK_FAILURE: string | null = null;
    ES3_REQUIRED: string | null = null;
    LEGACY_CACHED: string | null = null;
    AUTOMATIC_METHOD: string | null = null;

    jfields_RenderQualityStrings(): void {
    this.JOGL = "JOGL";
    this.DETAIL = "detail";
    this.CAMERA_BACK = "cameraBack";
    this.CAR_GLOW = "carGlow";
    this.SAMPLER = "myTexture";
    this.LIGHT_POSITION = "lightPos";
    this.LIGHT_COLOR = "lightColor";
    this.CAMERA_POSITION = "cameraPos";
    this.DIMENSION_SEPARATOR = "x";
    this.BEGIN_METHOD = "begin";
    this.LINKED_PROGRAM = " linked=true program=";
    this.SHADER_LABEL = " shader=";
    this.CREATE_METHOD = "create";
    this.LINK_FAILURE = "Failed to link ";
    this.ES3_REQUIRED = "Expected an ES 3 context, got major version ";
    this.LEGACY_CACHED = " quality=Legacy cached=true";
    this.AUTOMATIC_METHOD = "automatic";
    }
    

    jinit_RenderQualityStrings_0(): RenderQualityStrings {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_RenderQualityStrings();
        return this;
    }
    

    static getInstance(): RenderQualityStrings | null {
        return RenderQualityStrings.INSTANCE;
    }
}

