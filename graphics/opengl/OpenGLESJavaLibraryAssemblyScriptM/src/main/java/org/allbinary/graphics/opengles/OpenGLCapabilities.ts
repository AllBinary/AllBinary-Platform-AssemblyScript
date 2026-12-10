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
        let METHOD_NAME: string | null = "initGLCapabilities";
        do {
            let features: Features | null = Features.getInstance(); if (JThrowable.pending !== null) break;
            let openGLFeatureFactory: OpenGLFeatureFactory | null = OpenGLFeatureFactory.getInstance(); if (JThrowable.pending !== null) break;
            let openGLImageSpecificFactory: OpenGLImageSpecificFactory | null = OpenGLImageSpecificFactory.getInstance(); if (JThrowable.pending !== null) break;
            let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) break;
            this.glVersionString = gl!.glGetString(GL10_JStatics.GL_VERSION); if (JThrowable.pending !== null) break;
            let GL_SHADING_LANGUAGE_VERSION: i32 = 0x8b8c;
            this.glShaderVersionString = gl!.glGetString(GL_SHADING_LANGUAGE_VERSION); if (JThrowable.pending !== null) break;
            if (this.glShaderVersionString == null) {
                this.glShaderVersionString = this.stringUtil!.EMPTY_STRING;
            }
            do {
                if (this.glShaderVersionString != null && JString.indexOf1(this.glShaderVersionString, (<u16>0x2E)) >= 0) {
                    let startIndex: i32 = JString.lastIndexOf1(this.glShaderVersionString, (<u16>0x20)); if (JThrowable.pending !== null) break;
                    if (startIndex >= 0) {
                        this.glShaderVersionString = JString.substring1(this.glShaderVersionString, startIndex + 1); if (JThrowable.pending !== null) break;
                    } if (JThrowable.pending !== null) break;
                    this.shaderVersion = JInteger.parseInt1(JString.replace2(this.glShaderVersionString, CommonSeps.getInstance()!.PERIOD, StringUtil.getInstance()!.EMPTY_STRING)); if (JThrowable.pending !== null) break;
                } if (JThrowable.pending !== null) break;
            } while (false); if (JThrowable.pending != null) {
                let e: JException | null = changetype<JException | null>(JThrowable.take());
                let commonStrings: CommonStrings | null = CommonStrings.getInstance(); if (JThrowable.pending !== null) break;
                this.logUtil!.put(commonStrings!.EXCEPTION, this, METHOD_NAME, e); if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
            this.glRenderer = gl!.glGetString(GL10_JStatics.GL_RENDERER); if (JThrowable.pending !== null) break;
            this.glVendor = gl!.glGetString(GL10_JStatics.GL_VENDOR); if (JThrowable.pending !== null) break;
            this.glExtensions = gl!.glGetString(GL10_JStatics.GL_EXTENSIONS); if (JThrowable.pending !== null) break;
            if (JString.indexOf1(this.glExtensions, this.GL_EXT_GPU_SHADER_100) >= 0) {
                this.glExtensionGPUShader100 = true;
            } else {
                this.glExtensionGPUShader100 = false;
            } if (JThrowable.pending !== null) break;
            if (JString.indexOf1(this.glExtensions, this.GL_EXT_GPU_SHADER4) >= 0) {
                this.glExtensionGPUShader4 = true;
            } else {
                this.glExtensionGPUShader4 = false;
            } if (JThrowable.pending !== null) break;
            if (this.glRenderer == null) {
                this.glRenderer = this.stringUtil!.EMPTY_STRING;
            }
            if (JString.indexOf1(JString.toLowerCase0(this.glRenderer), "pixelflinger") >= 0) {
                this.acceleratedString = jstr("Probably Not for ") + jstr(this.glRenderer);
                this.possiblyAccelerated = false;
            } else {
                this.acceleratedString = jstr("Probably for ") + jstr(this.glRenderer);
                this.possiblyAccelerated = true;
            } if (JThrowable.pending !== null) break;
            this.glExtensionDrawTexture = false;
            if (this.glVersionString == null) {
                this.glVersionString = this.stringUtil!.EMPTY_STRING;
                this.glVersion = this.VERSION_UNK;
            } else if (JString.indexOf1(this.glVersionString, " 1.0") >= 0) {
                this.glVersion = this.VERSION_1_0;
            } else if (JString.indexOf1(this.glVersionString, " 1.1") >= 0) {
                this.glVersion = this.VERSION_1_1;
            } else {
                this.glVersion = this.VERSION_UNK;
            } if (JThrowable.pending !== null) break;
            if ((gl instanceof GL11)) {
                this.glInstanceVersion = this.VERSION_1_1;
            } else if ((gl instanceof GL10)) {
                this.glInstanceVersion = this.VERSION_1_0;
            }
            if (this.glVendor == null) {
                this.glVendor = this.stringUtil!.EMPTY_STRING;
            }
            if (this.glExtensions == null) {
                this.glExtensions = this.stringUtil!.EMPTY_STRING;
            }
            if (this.possiblyAccelerated) {
                PreLogUtil.put(JObject.jtoString(new StringMaker().jinit_StringMaker_0()!.append("VBO:?")!.appendboolean((this.glInstanceVersion == this.VERSION_1_1))!.append("||")!.appendboolean(this.isExtension(openGLFeatureFactory!.OPENGL_VERTEX_BUFFER_OBJECT))), this, METHOD_NAME); if (JThrowable.pending !== null) break;
                if ((this.glInstanceVersion == this.VERSION_1_1 || this.isExtension(openGLFeatureFactory!.OPENGL_VERTEX_BUFFER_OBJECT))) {
                    if (AndroidUtil.isAndroid()) {
                        PreLogUtil.put("VBO implementation was detected, but disabled by default for Android", this, METHOD_NAME); if (JThrowable.pending !== null) break;
                    } else {
                        PreLogUtil.put("VBO implementation was detected, but disabled for now", this, METHOD_NAME); if (JThrowable.pending !== null) break;
                    } if (JThrowable.pending !== null) break;
                } if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
            let stringUtil: StringUtil | null = StringUtil.getInstance(); if (JThrowable.pending !== null) break;
            if (features!.isDefault(openGLFeatureFactory!.OPENGL_AUTO_SELECT)) {
                if (this.vertexBufferObjectSupport) {
                    openGLImageSpecificFactory!.setImageFactory(new OpenGLESGL11VBOImageFactory().jinit_OpenGLESGL11VBOImageFactory_0()); if (JThrowable.pending !== null) break;
                } else {
                    stringBuffer!.append("OpenGL is on but "); if (JThrowable.pending !== null) break;
                    stringBuffer!.append(stringUtil!.toString1(openGLFeatureFactory!.OPENGL_DRAW_TEXTURE)); if (JThrowable.pending !== null) break;
                    stringBuffer!.append(" was not available"); if (JThrowable.pending !== null) break;
                    PreLogUtil.put(JObject.jtoString(stringBuffer), this, METHOD_NAME); if (JThrowable.pending !== null) break;
                    openGLImageSpecificFactory!.setImageFactory(new OpenGLESGL10ImageFactory().jinit_OpenGLESGL10ImageFactory_0()); if (JThrowable.pending !== null) break;
                } if (JThrowable.pending !== null) break;
            } else {
                stringBuffer!.append(stringUtil!.toString1(openGLFeatureFactory!.OPENGL_AUTO_SELECT)); if (JThrowable.pending !== null) break;
                stringBuffer!.append(" is not on"); if (JThrowable.pending !== null) break;
                PreLogUtil.put(JObject.jtoString(stringBuffer), this, METHOD_NAME); if (JThrowable.pending !== null) break;
                openGLImageSpecificFactory!.setImageFactory(new OpenGLESGL10ImageFactory().jinit_OpenGLESGL10ImageFactory_0()); if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
            let maxTextureSizeArray: StaticArray<i32> | null = new StaticArray<i32>(1);
            gl!.glGetIntegerv_3(GL10_JStatics.GL_MAX_TEXTURE_SIZE, maxTextureSizeArray, 0); if (JThrowable.pending !== null) break;
            this.maxTextureSize = maxTextureSizeArray![0];
            this.initialized = true;
        } while (false); if (JThrowable.pending != null) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            let commonStrings: CommonStrings | null = CommonStrings.getInstance(); if (JThrowable.pending !== null) return;
            this.logUtil!.put(commonStrings!.EXCEPTION, this, METHOD_NAME, e); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    isExtension(gameFeature: OpenGLFeature | null): bool {
        let index: i32 = JString.indexOf1(this.glExtensions, gameFeature!.getName()); if (JThrowable.pending !== null) return false;
        if (index >= 0) {
            return true;
        } else {
            return false;
        }
        return false;
    }
    

    isGlExtensionDrawTexture(): bool {
        this.requireInitialization(); if (JThrowable.pending !== null) return false;
        return this.glExtensionDrawTexture;
    }
    

    isGlExtensionGPUShader100(): bool {
        return this.glExtensionGPUShader100;
    }
    

    isGlExtensionGPUShader4(): bool {
        this.requireInitialization(); if (JThrowable.pending !== null) return false;
        return this.glExtensionGPUShader4;
    }
    

    getGlVersion(): string | null {
        this.requireInitialization(); if (JThrowable.pending !== null) return null;
        return this.glVersion;
    }
    

    getGlVersionString(): string | null {
        this.requireInitialization(); if (JThrowable.pending !== null) return null;
        return this.glVersionString;
    }
    

    getGlShaderVersion(): string | null {
        this.requireInitialization(); if (JThrowable.pending !== null) return null;
        return this.glShaderVersionString;
    }
    

    isGlThreedDrawTexture(): bool {
        this.requireInitialization(); if (JThrowable.pending !== null) return false;
        return this.glThreedDrawTexture;
    }
    

    getGlRenderer(): string | null {
        this.requireInitialization(); if (JThrowable.pending !== null) return null;
        return this.glRenderer;
    }
    

    isVertexBufferObjectSupport(): bool {
        this.requireInitialization(); if (JThrowable.pending !== null) return false;
        return this.vertexBufferObjectSupport;
    }
    

    isTextureSizeValid(widthAndHeight: i32): bool {
        this.requireInitialization(); if (JThrowable.pending !== null) return false;
        if (this.maxTextureSize >= widthAndHeight) {
            return true;
        }
        return false;
    }
    

    toString(): string | null {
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
            let tokenizer: Tokenizer | null = new Tokenizer().jinit_Tokenizer_1(commonSeps!.SPACE); if (JThrowable.pending !== null) break;
            let list: BasicArrayList | null = tokenizer!.getTokensFromString(this.glExtensions, new BasicArrayListD().jinit_BasicArrayListD_0()); if (JThrowable.pending !== null) break;
            let size: i32 = list!.size(); if (JThrowable.pending !== null) break;
            for (let index: i32 = 0; index < size; index++) {
                stringBuffer!.append(commonSeps!.NEW_LINE); if (JThrowable.pending !== null) break;
                stringBuffer!.append(this.stringUtil!.toString1(list!.objectArray![index])); if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            let commonStrings: CommonStrings | null = CommonStrings.getInstance(); if (JThrowable.pending !== null) return null;
            PreLogUtil.putOE(commonStrings!.EXCEPTION, this, commonStrings!.TOSTRING, e); if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return JObject.jtoString(stringBuffer);
    }
}

