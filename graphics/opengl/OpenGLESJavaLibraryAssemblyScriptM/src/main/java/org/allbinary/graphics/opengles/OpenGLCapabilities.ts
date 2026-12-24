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
// package org.allbinary.graphics.opengles
// import javax.microedition.khronos.opengles.GL10
// import javax.microedition.khronos.opengles.GL11
// import org.allbinary.AndroidUtil
// import org.allbinary.image.opengles.OpenGLESGL10ImageFactory
// import org.allbinary.image.opengles.OpenGLESGL11VBOImageFactory
// import org.allbinary.image.opengles.OpenGLImageSpecificFactory
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD
// import org.allbinary.string.CommonSeps
// import org.allbinary.string.CommonStrings
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.logic.string.StringUtil
// import org.allbinary.logic.string.tokens.Tokenizer
// import org.allbinary.logic.communication.log.PreLogUtil
// import org.allbinary.game.configuration.feature.Features
// import org.allbinary.logic.communication.log.LogUtil

@global export class OpenGLCapabilities extends JObject {

    jclassName(): string {
        return "org.allbinary.graphics.opengles.OpenGLCapabilities";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (OpenGLCapabilities.jclinitDone) return;
        const jsaved = JThrowable.take(); OpenGLCapabilities.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        OpenGLCapabilities.jclinitDone = true;
        OpenGLCapabilities.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: OpenGLCapabilities | null = null;
    static get instance(): OpenGLCapabilities | null {
        OpenGLCapabilities.jclinit();
        return OpenGLCapabilities.jv_instance;
    }
    static set instance(value: OpenGLCapabilities | null) {
        OpenGLCapabilities.jclinit();
        OpenGLCapabilities.jv_instance = value;
    }
    static jclinit_instance(): void {
        OpenGLCapabilities.jv_instance = new OpenGLCapabilities().jinit_OpenGLCapabilities_0();
    }
    logUtil: LogUtil | null = null;
    CUSTOM_GL_SURFACE_VIEW: bool = false;
    stringUtil: StringUtil | null = null;
    initialized: bool = false;
    glVersionString: string | null = null;
    glShaderVersionString: string | null = null;
    shaderVersion: i32 = 0;
    glRenderer: string | null = null;
    glVendor: string | null = null;
    glExtensions: string | null = null;
    possiblyAccelerated: bool = false;
    acceleratedString: string | null = null;
    maxTextureSize: i32 = 0;
    VERSION_1_0: string | null = null;
    VERSION_1_1: string | null = null;
    VERSION_2_0: string | null = null;
    VERSION_3_0: string | null = null;
    VERSION_3_1: string | null = null;
    VERSION_3_2: string | null = null;
    VERSION_HIGHER_THAN_EXISTS: string | null = null;
    VERSION_UNK: string | null = null;
    GL_EXT_GPU_SHADER_100: string | null = null;
    GL_EXT_GPU_SHADER4: string | null = null;
    glVersion: string | null = null;
    glInstanceVersion: string | null = null;
    glExtensionDrawTexture: bool = false;
    glThreedDrawTexture: bool = false;
    glExtensionGPUShader4: bool = false;
    glExtensionGPUShader100: bool = false;
    vertexBufferObjectSupport: bool = false;

    jfields_OpenGLCapabilities(): void {
    this.logUtil = LogUtil.getInstance();
    this.CUSTOM_GL_SURFACE_VIEW = true;
    this.stringUtil = StringUtil.getInstance();
    this.initialized = false;
    this.glVersionString = this.stringUtil!.EMPTY_STRING;
    this.glShaderVersionString = this.stringUtil!.EMPTY_STRING;
    this.shaderVersion = 0;
    this.glRenderer = this.stringUtil!.EMPTY_STRING;
    this.glVendor = this.stringUtil!.EMPTY_STRING;
    this.glExtensions = this.stringUtil!.EMPTY_STRING;
    this.possiblyAccelerated = false;
    this.acceleratedString = this.stringUtil!.EMPTY_STRING;
    this.maxTextureSize = 64;
    this.VERSION_1_0 = "1.0";
    this.VERSION_1_1 = "1.1";
    this.VERSION_2_0 = "2.0";
    this.VERSION_3_0 = "3.0";
    this.VERSION_3_1 = "3.1";
    this.VERSION_3_2 = "3.2";
    this.VERSION_HIGHER_THAN_EXISTS = "999.999";
    this.VERSION_UNK = "Unk";
    this.GL_EXT_GPU_SHADER_100 = "GL_ARB_shading_language_100";
    this.GL_EXT_GPU_SHADER4 = "GL_EXT_gpu_shader4";
    this.glVersion = this.glVersionString;
    this.glInstanceVersion = this.VERSION_UNK;
    this.glExtensionDrawTexture = false;
    this.glThreedDrawTexture = false;
    this.glExtensionGPUShader4 = false;
    this.glExtensionGPUShader100 = false;
    this.vertexBufferObjectSupport = false;
    }
    

    static getInstance(): OpenGLCapabilities | null {
        return OpenGLCapabilities.instance;
    }
    

    jinit_OpenGLCapabilities_0(): OpenGLCapabilities {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_OpenGLCapabilities();
        return this;
    }
    

    isInitialized(): bool {
        return this.initialized;
    }
    

    requireInitialization(): void {
    }
    

    initCapabilities(gl: GL10 | null): void {
        if (JThrowable.pending !== null) return;
        let METHOD_NAME: string | null = "initGLCapabilities";
        do {
            let features: Features | null = Features.getInstance(); if (JThrowable.pending !== null) break;
            let openGLFeatureFactory: OpenGLFeatureFactory | null = OpenGLFeatureFactory.getInstance(); if (JThrowable.pending !== null) break;
            let openGLImageSpecificFactory: OpenGLImageSpecificFactory | null = OpenGLImageSpecificFactory.getInstance(); if (JThrowable.pending !== null) break;
            let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) break;
            { const jt = jnn(gl).glGetString(GL10_JStatics.GL_VERSION); if (JThrowable.pending !== null) break; this.glVersionString = jt; }; if (JThrowable.pending !== null) break;
            let GL_SHADING_LANGUAGE_VERSION: i32 = 0x8b8c;
            let fixedES: bool = this.glVersionString != null && (JString.startsWith1(jsnn(this.glVersionString), "OpenGL ES-CM 1.") || JString.startsWith1(jsnn(this.glVersionString), "OpenGL ES-CL 1.") || JString.startsWith1(jsnn(this.glVersionString), "OpenGL ES 1.")); if (JThrowable.pending !== null) break;
            { const jt = (!(fixedES) ? jnn(gl).glGetString(GL_SHADING_LANGUAGE_VERSION) : null); if (JThrowable.pending !== null) break; this.glShaderVersionString = jt; }; if (JThrowable.pending !== null) break;
            if (this.glShaderVersionString == null) {
                { const jt = jnn(this.stringUtil).EMPTY_STRING; if (JThrowable.pending !== null) break; this.glShaderVersionString = jt; }; if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
            do {
                if (this.glShaderVersionString != null && JString.indexOf1(jsnn(this.glShaderVersionString), (<u16>0x2E)) >= 0) { if (JThrowable.pending !== null) break;
                    let startIndex: i32 = JString.lastIndexOf1(jsnn(this.glShaderVersionString), (<u16>0x20)); if (JThrowable.pending !== null) break;
                    if (startIndex >= 0) {
                        { const jt = JString.substring1(jsnn(this.glShaderVersionString), startIndex + 1); if (JThrowable.pending !== null) break; this.glShaderVersionString = jt; }; if (JThrowable.pending !== null) break;
                    } if (JThrowable.pending !== null) break;
                    { const jt = JInteger.parseInt1(JString.replace2(jsnn(this.glShaderVersionString), jnn(CommonSeps.getInstance()).PERIOD, jnn(StringUtil.getInstance()).EMPTY_STRING)); if (JThrowable.pending !== null) break; this.shaderVersion = jt; }; if (JThrowable.pending !== null) break;
                } if (JThrowable.pending !== null) break;
            } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
                let e: JException | null = changetype<JException | null>(JThrowable.take());
                let commonStrings: CommonStrings | null = CommonStrings.getInstance(); if (JThrowable.pending !== null) break;
                jnn(this.logUtil).put(jnn(commonStrings).EXCEPTION, this, METHOD_NAME, e); if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
            { const jt = jnn(gl).glGetString(GL10_JStatics.GL_RENDERER); if (JThrowable.pending !== null) break; this.glRenderer = jt; }; if (JThrowable.pending !== null) break;
            { const jt = jnn(gl).glGetString(GL10_JStatics.GL_VENDOR); if (JThrowable.pending !== null) break; this.glVendor = jt; }; if (JThrowable.pending !== null) break;
            { const jt = jnn(gl).glGetString(GL10_JStatics.GL_EXTENSIONS); if (JThrowable.pending !== null) break; this.glExtensions = jt; }; if (JThrowable.pending !== null) break;
            if (JString.indexOf1(jsnn(this.glExtensions), this.GL_EXT_GPU_SHADER_100) >= 0) { if (JThrowable.pending !== null) break;
                this.glExtensionGPUShader100 = true;
            } else { if (JThrowable.pending !== null) break;
                this.glExtensionGPUShader100 = false;
            } if (JThrowable.pending !== null) break;
            if (JString.indexOf1(jsnn(this.glExtensions), this.GL_EXT_GPU_SHADER4) >= 0) { if (JThrowable.pending !== null) break;
                this.glExtensionGPUShader4 = true;
            } else { if (JThrowable.pending !== null) break;
                this.glExtensionGPUShader4 = false;
            } if (JThrowable.pending !== null) break;
            if (this.glRenderer == null) {
                { const jt = jnn(this.stringUtil).EMPTY_STRING; if (JThrowable.pending !== null) break; this.glRenderer = jt; }; if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
            if (JString.indexOf1(jsnn(JString.toLowerCase0(jsnn(this.glRenderer))), "pixelflinger") >= 0) { if (JThrowable.pending !== null) break;
                this.acceleratedString = jstr("Probably Not for ") + jstr(this.glRenderer);
                this.possiblyAccelerated = false;
            } else { if (JThrowable.pending !== null) break;
                this.acceleratedString = jstr("Probably for ") + jstr(this.glRenderer);
                this.possiblyAccelerated = true;
            } if (JThrowable.pending !== null) break;
            this.glExtensionDrawTexture = false;
            if (this.glVersionString == null) {
                { const jt = jnn(this.stringUtil).EMPTY_STRING; if (JThrowable.pending !== null) break; this.glVersionString = jt; }; if (JThrowable.pending !== null) break;
                this.glVersion = this.VERSION_UNK;
            } else if (JString.indexOf1(jsnn(this.glVersionString), " 1.0") >= 0) { if (JThrowable.pending !== null) break;
                this.glVersion = this.VERSION_1_0;
            } else { if (JThrowable.pending !== null) break; if (JString.indexOf1(jsnn(this.glVersionString), " 1.1") >= 0) { if (JThrowable.pending !== null) break;
                this.glVersion = this.VERSION_1_1;
            } else { if (JThrowable.pending !== null) break; if (JString.startsWith1(jsnn(this.glVersionString), "OpenGL ES 2.0")) { if (JThrowable.pending !== null) break;
                this.glVersion = this.VERSION_2_0;
            } else { if (JThrowable.pending !== null) break; if (JString.startsWith1(jsnn(this.glVersionString), "OpenGL ES 3.0")) { if (JThrowable.pending !== null) break;
                this.glVersion = this.VERSION_3_0;
            } else { if (JThrowable.pending !== null) break; if (JString.startsWith1(jsnn(this.glVersionString), "OpenGL ES 3.1")) { if (JThrowable.pending !== null) break;
                this.glVersion = this.VERSION_3_1;
            } else { if (JThrowable.pending !== null) break; if (JString.startsWith1(jsnn(this.glVersionString), "OpenGL ES 3.2")) { if (JThrowable.pending !== null) break;
                this.glVersion = this.VERSION_3_2;
            } else { if (JThrowable.pending !== null) break;
                this.glVersion = this.VERSION_UNK;
            } } } } } } if (JThrowable.pending !== null) break;
            if ((gl instanceof GL11)) {
                this.glInstanceVersion = this.VERSION_1_1;
            } else if ((gl instanceof GL10)) {
                this.glInstanceVersion = this.VERSION_1_0;
            }
            if (this.glVendor == null) {
                { const jt = jnn(this.stringUtil).EMPTY_STRING; if (JThrowable.pending !== null) break; this.glVendor = jt; }; if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
            if (this.glExtensions == null) {
                { const jt = jnn(this.stringUtil).EMPTY_STRING; if (JThrowable.pending !== null) break; this.glExtensions = jt; }; if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
            if (this.possiblyAccelerated) {
                PreLogUtil.put(JObject.jtoString(jnn(jnn(jnn(jnn(new StringMaker().jinit_StringMaker_0()).append("VBO:?")).appendboolean((this.glInstanceVersion == this.VERSION_1_1))).append("||")).appendboolean(this.isExtension(jnn(openGLFeatureFactory).OPENGL_VERTEX_BUFFER_OBJECT))), this, METHOD_NAME); if (JThrowable.pending !== null) break;
                if ((this.glInstanceVersion == this.VERSION_1_1 || this.isExtension(jnn(openGLFeatureFactory).OPENGL_VERTEX_BUFFER_OBJECT))) { if (JThrowable.pending !== null) break;
                    if (AndroidUtil.isAndroid()) { if (JThrowable.pending !== null) break;
                        PreLogUtil.put("VBO implementation was detected, but disabled by default for Android", this, METHOD_NAME); if (JThrowable.pending !== null) break;
                    } else { if (JThrowable.pending !== null) break;
                        PreLogUtil.put("VBO implementation was detected, but disabled for now", this, METHOD_NAME); if (JThrowable.pending !== null) break;
                    } if (JThrowable.pending !== null) break;
                } if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
            let stringUtil: StringUtil | null = StringUtil.getInstance(); if (JThrowable.pending !== null) break;
            if (jnn(features).isDefault(jnn(openGLFeatureFactory).OPENGL_AUTO_SELECT)) { if (JThrowable.pending !== null) break;
                if (this.vertexBufferObjectSupport) {
                    { const jarg1 = new OpenGLESGL11VBOImageFactory().jinit_OpenGLESGL11VBOImageFactory_0(); if (JThrowable.pending !== null) break; jnn(openGLImageSpecificFactory).setImageFactory(jarg1); } if (JThrowable.pending !== null) break;
                } else {
                    jnn(stringBuffer).append("OpenGL is on but "); if (JThrowable.pending !== null) break;
                    { const jarg1 = jnn(stringUtil).toString1(jnn(openGLFeatureFactory).OPENGL_DRAW_TEXTURE); if (JThrowable.pending !== null) break; jnn(stringBuffer).append(jarg1); } if (JThrowable.pending !== null) break;
                    jnn(stringBuffer).append(" was not available"); if (JThrowable.pending !== null) break;
                    PreLogUtil.put(JObject.jtoString(stringBuffer), this, METHOD_NAME); if (JThrowable.pending !== null) break;
                    { const jarg1 = new OpenGLESGL10ImageFactory().jinit_OpenGLESGL10ImageFactory_0(); if (JThrowable.pending !== null) break; jnn(openGLImageSpecificFactory).setImageFactory(jarg1); } if (JThrowable.pending !== null) break;
                } if (JThrowable.pending !== null) break;
            } else { if (JThrowable.pending !== null) break;
                { const jarg1 = jnn(stringUtil).toString1(jnn(openGLFeatureFactory).OPENGL_AUTO_SELECT); if (JThrowable.pending !== null) break; jnn(stringBuffer).append(jarg1); } if (JThrowable.pending !== null) break;
                jnn(stringBuffer).append(" is not on"); if (JThrowable.pending !== null) break;
                PreLogUtil.put(JObject.jtoString(stringBuffer), this, METHOD_NAME); if (JThrowable.pending !== null) break;
                { const jarg1 = new OpenGLESGL10ImageFactory().jinit_OpenGLESGL10ImageFactory_0(); if (JThrowable.pending !== null) break; jnn(openGLImageSpecificFactory).setImageFactory(jarg1); } if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
            let maxTextureSizeArray: StaticArray<i32> | null = new StaticArray<i32>(1);
            jnn(gl).glGetIntegerv_3(GL10_JStatics.GL_MAX_TEXTURE_SIZE, maxTextureSizeArray, 0); if (JThrowable.pending !== null) break;
            { const jt = JArrays.getn(maxTextureSizeArray, 0); if (JThrowable.pending !== null) break; this.maxTextureSize = jt; }; if (JThrowable.pending !== null) break;
            this.initialized = true;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            let commonStrings: CommonStrings | null = CommonStrings.getInstance(); if (JThrowable.pending !== null) return;
            this.logUtil!.put(commonStrings!.EXCEPTION, this, METHOD_NAME, e); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    isExtension(gameFeature: OpenGLFeature | null): bool {
        if (JThrowable.pending !== null) return false;
        let index: i32 = JString.indexOf1(this.glExtensions, gameFeature!.getName()); if (JThrowable.pending !== null) return false;
        if (index >= 0) {
            return true;
        } else {
            return false;
        }
        return false;
    }
    

    isGlExtensionDrawTexture(): bool {
        if (JThrowable.pending !== null) return false;
        this.requireInitialization(); if (JThrowable.pending !== null) return false;
        return this.glExtensionDrawTexture;
    }
    

    isGlExtensionGPUShader100(): bool {
        return this.glExtensionGPUShader100;
    }
    

    isGlExtensionGPUShader4(): bool {
        if (JThrowable.pending !== null) return false;
        this.requireInitialization(); if (JThrowable.pending !== null) return false;
        return this.glExtensionGPUShader4;
    }
    

    getGlVersion(): string | null {
        if (JThrowable.pending !== null) return null;
        this.requireInitialization(); if (JThrowable.pending !== null) return null;
        return this.glVersion;
    }
    

    getGlVersionString(): string | null {
        if (JThrowable.pending !== null) return null;
        this.requireInitialization(); if (JThrowable.pending !== null) return null;
        return this.glVersionString;
    }
    

    getGlShaderVersion(): string | null {
        if (JThrowable.pending !== null) return null;
        this.requireInitialization(); if (JThrowable.pending !== null) return null;
        return this.glShaderVersionString;
    }
    

    isGlThreedDrawTexture(): bool {
        if (JThrowable.pending !== null) return false;
        this.requireInitialization(); if (JThrowable.pending !== null) return false;
        return this.glThreedDrawTexture;
    }
    

    getGlRenderer(): string | null {
        if (JThrowable.pending !== null) return null;
        this.requireInitialization(); if (JThrowable.pending !== null) return null;
        return this.glRenderer;
    }
    

    isVertexBufferObjectSupport(): bool {
        if (JThrowable.pending !== null) return false;
        this.requireInitialization(); if (JThrowable.pending !== null) return false;
        return this.vertexBufferObjectSupport;
    }
    

    isTextureSizeValid(widthAndHeight: i32): bool {
        if (JThrowable.pending !== null) return false;
        this.requireInitialization(); if (JThrowable.pending !== null) return false;
        if (this.maxTextureSize >= widthAndHeight) {
            return true;
        }
        return false;
    }
    

    toString(): string | null {
        if (JThrowable.pending !== null) return null;
        let commonSeps: CommonSeps | null = CommonSeps.getInstance(); if (JThrowable.pending !== null) return null;
        let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return null;
        stringBuffer!.append("GL_VERSION: "); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(this.glVersionString); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(" GL_SHADING_LANGUAGE_VERSION: "); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(this.glShaderVersionString); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(" GL_RENDERER: "); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(this.glRenderer); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(" GL_VENDOR: "); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(this.glVendor); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(commonSeps!.NEW_LINE); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(" Is Accelerated: "); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(this.acceleratedString); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(commonSeps!.NEW_LINE); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(" VBO Support: "); if (JThrowable.pending !== null) return null;
        stringBuffer!.appendboolean(this.isVertexBufferObjectSupport()); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(commonSeps!.NEW_LINE); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(" Max Texture Size: "); if (JThrowable.pending !== null) return null;
        stringBuffer!.appendint(this.maxTextureSize); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(commonSeps!.NEW_LINE); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(" GL_EXTENSIONS: "); if (JThrowable.pending !== null) return null;
        do {
            let tokenizer: Tokenizer | null = new Tokenizer().jinit_Tokenizer_1(jnn(commonSeps).SPACE); if (JThrowable.pending !== null) break;
            let list: BasicArrayList | null = jnn(tokenizer).getTokensFromString(this.glExtensions, new BasicArrayListD().jinit_BasicArrayListD_0()); if (JThrowable.pending !== null) break;
            let size: i32 = jnn(list).size(); if (JThrowable.pending !== null) break;
            for (let index: i32 = 0; index < size; index++) {
                jnn(stringBuffer).append(jnn(commonSeps).NEW_LINE); if (JThrowable.pending !== null) break;
                { const jarg1 = jnn(this.stringUtil).toString1(JArrays.getn(jnn(list).objectArray, index)); if (JThrowable.pending !== null) break; jnn(stringBuffer).append(jarg1); } if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            let commonStrings: CommonStrings | null = CommonStrings.getInstance(); if (JThrowable.pending !== null) return null;
            PreLogUtil.putOE(commonStrings!.EXCEPTION, this, commonStrings!.TOSTRING, e); if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return JObject.jtoString(stringBuffer);
    }
}

