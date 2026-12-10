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
// import java.io.Closeable
// import java.io.DataInputStream
// import java.io.InputStream
// import java.io.OutputStream
// import org.allbinary.TsUtil
// import org.allbinary.logic.io.AbDataOutputStream
// import org.allbinary.logic.io.FileStreamFactory
// import org.allbinary.logic.io.StreamUtil
// import org.allbinary.logic.io.file.FileFactory
// import org.allbinary.string.CommonStrings
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.logic.string.StringUtil
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.logic.communication.log.PreLogUtil
// import org.allbinary.game.configuration.event.ChangedGameFeatureListener
// import org.allbinary.game.configuration.feature.Feature
// import org.allbinary.game.configuration.feature.Features
// import org.allbinary.game.configuration.feature.MainFeatureFactory
// import org.allbinary.logic.NullUtil
// import org.allbinary.logic.io.NullCloseable

@global export class OpenGLConfiguration extends JObject {

    jclassName(): string {
        return "org.allbinary.graphics.opengles.OpenGLConfiguration";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (OpenGLConfiguration.jclinitDone) return;
        OpenGLConfiguration.jclinitDone = true;
        OpenGLConfiguration.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: Object | null = null;
    static get instance(): Object | null {
        OpenGLConfiguration.jclinit();
        return OpenGLConfiguration.jv_instance;
    }
    static set instance(value: Object | null) {
        OpenGLConfiguration.jclinit();
        OpenGLConfiguration.jv_instance = value;
    }
    static jclinit_instance(): void {
        OpenGLConfiguration.jv_instance = NullUtil.getInstance()!.NULL_OBJECT;
    }
    logUtil: LogUtil | null = null;
    FILE: string | null = null;
    commonStrings: CommonStrings | null = null;
    tsUtil: TsUtil | null = null;
    opengl: bool = false;
    type: OpenGLFeature | null = null;
    imageColor: OpenGLFeature | null = null;
    color: OpenGLFeature | null = null;
    versionSelector: OpenGLFeature | null = null;

    jfields_OpenGLConfiguration(): void {
    this.logUtil = LogUtil.getInstance();
    this.FILE = "OpenGLConfiguration.dat";
    this.commonStrings = CommonStrings.getInstance();
    this.tsUtil = TsUtil.getInstance();
    this.opengl = false;
    this.type = OpenGLFeatureFactory.getInstance()!.OPENGL_AS_GAME_THREAD;
    this.imageColor = OpenGLFeatureFactory.getInstance()!.IMAGE_COLOR_DEPTH_4444;
    this.color = OpenGLFeatureFactory.getInstance()!.IMAGE_COLOR_DEPTH_4444;
    this.versionSelector = OpenGLFeatureFactory.getInstance()!.OPENGL_AUTO_SELECT;
    }
    

    static getInstance(): OpenGLConfiguration | null {
        if (OpenGLConfiguration.instance == changetype<Object | null>(NullUtil.getInstance()!.NULL_OBJECT)) {
            OpenGLConfiguration.instance = new OpenGLConfiguration().jinit_OpenGLConfiguration_0(); if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return changetype<OpenGLConfiguration | null>(OpenGLConfiguration.instance);
    }
    

    jinit_OpenGLConfiguration_0(): OpenGLConfiguration {
        super.jinit_JObject_0();
        this.jfields_OpenGLConfiguration();
        do {
            if (FileFactory.getInstance()!.isFile(this.FILE)) {
                this.read(); if (JThrowable.pending !== null) break;
            } else {
                this.write(); if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            this.logUtil!.put(this.commonStrings!.EXCEPTION, this, this.commonStrings!.CONSTRUCTOR, e); if (JThrowable.pending !== null) return this;
        } if (JThrowable.pending !== null) return this;
        return this;
    }
    

    read(): void {
        let openGLFeatureFactory: OpenGLFeatureFactory | null = OpenGLFeatureFactory.getInstance(); if (JThrowable.pending !== null) return;
        let fileInputStreamFactory: FileStreamFactory | null = FileStreamFactory.getInstance(); if (JThrowable.pending !== null) return;
        let fileInputStream: JInputStream | null = fileInputStreamFactory!.getFileInputStreamInstance(StringUtil.getInstance()!.EMPTY_STRING, this.FILE); if (JThrowable.pending !== null) return;
        let dataInputStream: JDataInputStream | null = new JDataInputStream().jinit_JDataInputStream_1(fileInputStream); if (JThrowable.pending !== null) return;
        let openGLValue: i32 = dataInputStream!.readInt(); if (JThrowable.pending !== null) return;
        if (openGLValue == 0) {
            this.setOpenGL(false); if (JThrowable.pending !== null) return;
        } else if (openGLValue == 1) {
            this.setOpenGL(true); if (JThrowable.pending !== null) return;
        } else {
            { JThrowable.raise(new JException().jinit_JException_1("Invalid OpenGL Setting")); return; }
        } if (JThrowable.pending !== null) return;
        let version: string | null = dataInputStream!.readUTF(); if (JThrowable.pending !== null) return;
        if (this.tsUtil!.compareTo(version, openGLFeatureFactory!.OPENGL_AUTO_SELECT!.getName()) == 0) {
            this.setVersionSelector(openGLFeatureFactory!.OPENGL_AUTO_SELECT); if (JThrowable.pending !== null) return;
        } else if (this.tsUtil!.compareTo(version, openGLFeatureFactory!.OPENGL_MINIMUM!.getName()) == 0) {
            this.setVersionSelector(openGLFeatureFactory!.OPENGL_MINIMUM); if (JThrowable.pending !== null) return;
        } else {
            { JThrowable.raise(new JException().jinit_JException_1(jstr("OpenGLConfiguration: Error reading version selector: ") + jstr(version))); return; }
        } if (JThrowable.pending !== null) return;
        let type: string | null = dataInputStream!.readUTF(); if (JThrowable.pending !== null) return;
        if (this.tsUtil!.compareTo(type, openGLFeatureFactory!.OPENGL_AS_GAME_THREAD!.getName()) == 0) {
            this.setType(openGLFeatureFactory!.OPENGL_AS_GAME_THREAD); if (JThrowable.pending !== null) return;
        } else if (this.tsUtil!.compareTo(type, openGLFeatureFactory!.OPENGL_AND_GAME_HAVE_DIFFERENT_THREADS!.getName()) == 0) {
            this.setType(openGLFeatureFactory!.OPENGL_AND_GAME_HAVE_DIFFERENT_THREADS); if (JThrowable.pending !== null) return;
        } else {
            { JThrowable.raise(new JException().jinit_JException_1("OpenGLConfiguration: Error reading image color")); return; }
        } if (JThrowable.pending !== null) return;
        let imageColor: string | null = dataInputStream!.readUTF(); if (JThrowable.pending !== null) return;
        if (this.tsUtil!.compareTo(imageColor, openGLFeatureFactory!.IMAGE_COLOR_DEPTH_4444!.getName()) == 0) {
            this.setImageColor(openGLFeatureFactory!.IMAGE_COLOR_DEPTH_4444); if (JThrowable.pending !== null) return;
        } else if (this.tsUtil!.compareTo(imageColor, openGLFeatureFactory!.IMAGE_COLOR_DEPTH_4444!.getName()) == 0) {
            this.setImageColor(openGLFeatureFactory!.IMAGE_COLOR_DEPTH_4444); if (JThrowable.pending !== null) return;
        } else if (this.tsUtil!.compareTo(imageColor, openGLFeatureFactory!.IMAGE_COLOR_DEPTH_4444!.getName()) == 0) {
            this.setImageColor(openGLFeatureFactory!.IMAGE_COLOR_DEPTH_4444); if (JThrowable.pending !== null) return;
        } else {
            { JThrowable.raise(new JException().jinit_JException_1(jstr("OpenGLConfiguration: Error reading image color: ") + jstr(imageColor))); return; }
        } if (JThrowable.pending !== null) return;
        let color: string | null = dataInputStream!.readUTF(); if (JThrowable.pending !== null) return;
        if (this.tsUtil!.compareTo(color, openGLFeatureFactory!.OPENGL_COLOR_DEPTH_4444!.getName()) == 0) {
            this.setColor(openGLFeatureFactory!.OPENGL_COLOR_DEPTH_4444); if (JThrowable.pending !== null) return;
        } else if (this.tsUtil!.compareTo(color, openGLFeatureFactory!.OPENGL_COLOR_DEPTH_565!.getName()) == 0) {
            this.setColor(openGLFeatureFactory!.OPENGL_COLOR_DEPTH_565); if (JThrowable.pending !== null) return;
        } else if (this.tsUtil!.compareTo(color, openGLFeatureFactory!.OPENGL_COLOR_DEPTH_8888!.getName()) == 0) {
            this.setColor(openGLFeatureFactory!.OPENGL_COLOR_DEPTH_8888); if (JThrowable.pending !== null) return;
        } else {
            { JThrowable.raise(new JException().jinit_JException_1(jstr("OpenGLConfiguration: Error reading color: ") + jstr(color))); return; }
        } if (JThrowable.pending !== null) return;
        PreLogUtil.put(jstr("Read Configuration: ") + jstr(this.toString()), this, "read"); if (JThrowable.pending !== null) return;
    }
    

    write(): void {
        let closeable: JCloseable | null = NullCloseable.NULL_CLOSEABLE;
        do {
            PreLogUtil.put(jstr("Write Configuration: ") + jstr(this.toString()), this, "write"); if (JThrowable.pending !== null) break;
            let fileInputStreamFactory: FileStreamFactory | null = FileStreamFactory.getInstance(); if (JThrowable.pending !== null) break;
            let fileOutputStream: JOutputStream | null = fileInputStreamFactory!.getFileOutputStreamInstance(StringUtil.getInstance()!.EMPTY_STRING, this.FILE); if (JThrowable.pending !== null) break;
            let dataOutputStream: AbDataOutputStream | null = new AbDataOutputStream().jinit_AbDataOutputStream_1(fileOutputStream); if (JThrowable.pending !== null) break;
            closeable = dataOutputStream;
            if (this.isOpenGL()) {
                dataOutputStream!.writeInt(1); if (JThrowable.pending !== null) break;
            } else {
                dataOutputStream!.writeInt(0); if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
            dataOutputStream!.writeUTF(this.getVersionSelector()!.getName()); if (JThrowable.pending !== null) break;
            dataOutputStream!.writeUTF(this.getType()!.getName()); if (JThrowable.pending !== null) break;
            dataOutputStream!.writeUTF(this.getImageColor()!.getName()); if (JThrowable.pending !== null) break;
            dataOutputStream!.writeUTF(this.getColor()!.getName()); if (JThrowable.pending !== null) break;
            dataOutputStream!.flush(); if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            { JThrowable.raise(e); return; }
        }
        {
            StreamUtil.getInstance()!.close(closeable); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    init(): void {
        let features: Features | null = Features.getInstance(); if (JThrowable.pending !== null) return;
        if (ChangedGameFeatureListener.getInstance()!.isChangedFeature(MainFeatureFactory.getInstance()!.STATIC)) {
            let openGLFeatureFactory: OpenGLFeatureFactory | null = OpenGLFeatureFactory.getInstance(); if (JThrowable.pending !== null) return;
            if (this.isOpenGL()) {
                if (features!.isFeature(openGLFeatureFactory!.OPENGL_2D) || features!.isFeature(openGLFeatureFactory!.OPENGL_3D) || features!.isFeature(openGLFeatureFactory!.OPENGL_2D_AND_3D)) {
                    if (!features!.isDefault(OpenGLFeatureFactory.getInstance()!.OPENGL)) {
                        this.logUtil!.putF("Turning on OpenGL as Default", this, this.commonStrings!.INIT); if (JThrowable.pending !== null) return;
                        features!.addDefault(OpenGLFeatureFactory.getInstance()!.OPENGL); if (JThrowable.pending !== null) return;
                        this.logUtil!.putF(jstr("Using OpenGL Type Feature: ") + jstr(this.getType()), this, this.commonStrings!.INIT); if (JThrowable.pending !== null) return;
                        features!.addDefault(this.getType()); if (JThrowable.pending !== null) return;
                        this.logUtil!.putF(jstr("Using OpenGL ImageColor Feature: ") + jstr(this.getImageColor()), this, this.commonStrings!.INIT); if (JThrowable.pending !== null) return;
                        features!.addDefault(this.getImageColor()); if (JThrowable.pending !== null) return;
                        this.logUtil!.putF(jstr("Using OpenGL Color Feature: ") + jstr(this.getColor()), this, this.commonStrings!.INIT); if (JThrowable.pending !== null) return;
                        features!.addDefault(this.getColor()); if (JThrowable.pending !== null) return;
                        this.logUtil!.putF(jstr("Using OpenGL Version Selector Feature: ") + jstr(this.getVersionSelector()), this, this.commonStrings!.INIT); if (JThrowable.pending !== null) return;
                        features!.addDefault(this.getVersionSelector()); if (JThrowable.pending !== null) return;
                    } if (JThrowable.pending !== null) return;
                } else {
                    this.logUtil!.putF("OpenGL is enabled, but this game does not support OpenGL (Probably from installing with the same package name from a game that had OpenGL available)", this, this.commonStrings!.INIT); if (JThrowable.pending !== null) return;
                } if (JThrowable.pending !== null) return;
            } else {
                this.logUtil!.putF("OpenGL is Off", this, this.commonStrings!.INIT); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } else {
            if (this.isOpenGL() && !features!.isDefault(OpenGLFeatureFactory.getInstance()!.OPENGL)) {
                PreLogUtil.put("OpenGL is set but not Enabled since statics where not cleared (Reboot or Complete exit is Required)", this, this.commonStrings!.INIT); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        PreLogUtil.put(this.toString(), this, this.commonStrings!.INIT); if (JThrowable.pending !== null) return;
    }
    

    update(gameFeature: Feature | null, colorLocked: bool): void {
        let features: Features | null = Features.getInstance(); if (JThrowable.pending !== null) return;
        let openGLFeatureFactory: OpenGLFeatureFactory | null = OpenGLFeatureFactory.getInstance(); if (JThrowable.pending !== null) return;
        let modified: bool = false;
        if (gameFeature == openGLFeatureFactory!.OPENGL) {
            if (features!.isFeature(gameFeature)) {
                if (!this.isOpenGL()) {
                    this.setOpenGL(true); if (JThrowable.pending !== null) return;
                    modified = true;
                } if (JThrowable.pending !== null) return;
            } else {
                if (this.isOpenGL()) {
                    this.setOpenGL(false); if (JThrowable.pending !== null) return;
                    modified = true;
                } if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        if (gameFeature == openGLFeatureFactory!.OPENGL_AND_GAME_HAVE_DIFFERENT_THREADS || gameFeature == openGLFeatureFactory!.OPENGL_AS_GAME_THREAD) {
            if (features!.isFeature(gameFeature)) {
                if (gameFeature != this.getType()) {
                    this.setType(changetype<OpenGLFeature | null>(gameFeature)); if (JThrowable.pending !== null) return;
                    modified = true;
                } if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        if (gameFeature == openGLFeatureFactory!.IMAGE_COLOR_DEPTH_4444 || gameFeature == openGLFeatureFactory!.IMAGE_COLOR_DEPTH_565 || gameFeature == openGLFeatureFactory!.IMAGE_COLOR_DEPTH_8888) {
            if (features!.isFeature(gameFeature)) {
                if (this.getImageColor() != gameFeature) {
                    this.setImageColor(changetype<OpenGLFeature | null>(gameFeature)); if (JThrowable.pending !== null) return;
                    if (colorLocked) {
                        if (gameFeature == openGLFeatureFactory!.IMAGE_COLOR_DEPTH_4444) {
                            this.setColor(openGLFeatureFactory!.OPENGL_COLOR_DEPTH_4444); if (JThrowable.pending !== null) return;
                        } else if (gameFeature == openGLFeatureFactory!.IMAGE_COLOR_DEPTH_565) {
                            this.setColor(openGLFeatureFactory!.OPENGL_COLOR_DEPTH_565); if (JThrowable.pending !== null) return;
                        } else if (gameFeature == openGLFeatureFactory!.IMAGE_COLOR_DEPTH_8888) {
                            this.setColor(openGLFeatureFactory!.OPENGL_COLOR_DEPTH_8888); if (JThrowable.pending !== null) return;
                        } if (JThrowable.pending !== null) return;
                    } if (JThrowable.pending !== null) return;
                    modified = true;
                } if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        if (gameFeature == openGLFeatureFactory!.OPENGL_COLOR_DEPTH_4444 || gameFeature == openGLFeatureFactory!.OPENGL_COLOR_DEPTH_565 || gameFeature == openGLFeatureFactory!.OPENGL_COLOR_DEPTH_8888) {
            if (features!.isFeature(gameFeature)) {
                if (this.getColor() != gameFeature) {
                    this.setColor(changetype<OpenGLFeature | null>(gameFeature)); if (JThrowable.pending !== null) return;
                    modified = true;
                } if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        if (gameFeature == openGLFeatureFactory!.OPENGL_AUTO_SELECT || gameFeature == openGLFeatureFactory!.OPENGL_MINIMUM) {
            if (features!.isFeature(gameFeature)) {
                this.setVersionSelector(changetype<OpenGLFeature | null>(gameFeature)); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
            modified = true;
        } if (JThrowable.pending !== null) return;
        if (modified) {
            this.write(); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    setOpenGL(opengl: bool): void {
        this.opengl = opengl;
    }
    

    isOpenGL(): bool {
        return this.opengl;
    }
    

    setImageColor(imageColor: OpenGLFeature | null): void {
        this.imageColor = imageColor;
    }
    

    getImageColor(): OpenGLFeature | null {
        return this.imageColor;
    }
    

    setColor(color: OpenGLFeature | null): void {
        this.color = color;
    }
    

    getColor(): OpenGLFeature | null {
        return this.color;
    }
    

    setVersionSelector(versionSelector: OpenGLFeature | null): void {
        this.versionSelector = versionSelector;
    }
    

    getVersionSelector(): OpenGLFeature | null {
        return this.versionSelector;
    }
    

    setType(type: OpenGLFeature | null): void {
        this.type = type;
    }
    

    getType(): OpenGLFeature | null {
        return this.type;
    }
    

    toString(): string | null {
        let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return null;
        let stringUtil: StringUtil | null = StringUtil.getInstance(); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(" isOpenGL: "); if (JThrowable.pending !== null) return null;
        stringBuffer!.appendboolean(this.isOpenGL()); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(" VersionSelector: "); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(stringUtil!.toString1(this.getVersionSelector())); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(" Type: "); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(stringUtil!.toString1(this.getType())); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(" Image Color: "); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(stringUtil!.toString1(this.getImageColor())); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(" Color: "); if (JThrowable.pending !== null) return null;
        stringBuffer!.append(stringUtil!.toString1(this.getColor())); if (JThrowable.pending !== null) return null;
        return JObject.jtoString(stringBuffer);
    }
}

