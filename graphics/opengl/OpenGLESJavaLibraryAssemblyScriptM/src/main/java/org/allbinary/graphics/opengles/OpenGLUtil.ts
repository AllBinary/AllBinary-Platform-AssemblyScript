// Generated Code Do Not Modify
// package org.allbinary.graphics.opengles
// import javax.microedition.khronos.opengles.GL10
// import javax.microedition.lcdui.Image
// import org.allbinary.device.LoadTextures
// import org.allbinary.device.OpenGLESGraphics
// import org.allbinary.graphics.canvas.transition.progress.ProgressCanvas
// import org.allbinary.graphics.canvas.transition.progress.ProgressCanvasFactory
// import org.allbinary.graphics.displayable.CanvasStrings
// import org.allbinary.graphics.displayable.DisplayInfoSingleton
// import org.allbinary.graphics.opengles.renderer.RendererStrings
// import org.allbinary.image.PreResourceImageUtil
// import org.allbinary.image.opengles.OpenGLESImage
// import org.allbinary.image.opengles.OpenGLImageCache
// import org.allbinary.image.opengles.OpenGLImageCacheFactory
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.logic.communication.log.PreLogUtil
// import org.allbinary.string.CommonLabels
// import org.allbinary.string.CommonStrings
// import org.allbinary.thread.SynchObject
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD

@global export class OpenGLUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.graphics.opengles.OpenGLUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (OpenGLUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); OpenGLUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        OpenGLUtil.jclinitDone = true;
        OpenGLUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: OpenGLUtil | null = null;
    static get instance(): OpenGLUtil | null {
        OpenGLUtil.jclinit();
        return OpenGLUtil.jv_instance;
    }
    static set instance(value: OpenGLUtil | null) {
        OpenGLUtil.jclinit();
        OpenGLUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        OpenGLUtil.jv_instance = new OpenGLUtil().jinit_OpenGLUtil_0();
    }
    logUtil: LogUtil | null = null;
    commonStrings: CommonStrings | null = null;
    renderStrings: RendererStrings | null = null;
    canvasStrings: CanvasStrings | null = null;
    displayInfoSingleton: DisplayInfoSingleton | null = null;
    preResourceImageUtil: PreResourceImageUtil | null = null;
    lockObject: SynchObject | null = null;
    anyType: SynchObject | null = null;
    list: BasicArrayList | null = null;
    runnableList: BasicArrayList | null = null;
    created: bool = false;
    surfaceCreatedAndInitialized: bool = false;

    jfields_OpenGLUtil(): void {
    this.logUtil = LogUtil.getInstance();
    this.commonStrings = CommonStrings.getInstance();
    this.renderStrings = RendererStrings.getInstance();
    this.canvasStrings = CanvasStrings.getInstance();
    this.displayInfoSingleton = DisplayInfoSingleton.getInstance();
    this.preResourceImageUtil = PreResourceImageUtil.getInstance();
    this.lockObject = new SynchObject().jinit_SynchObject_0();
    this.anyType = new SynchObject().jinit_SynchObject_0();
    this.list = new BasicArrayListD().jinit_BasicArrayListD_0();
    this.runnableList = new BasicArrayListD().jinit_BasicArrayListD_0();
    this.created = false;
    this.surfaceCreatedAndInitialized = false;
    }

    jinit_OpenGLUtil_0(): OpenGLUtil {
        super.jinit_JObject_0();
        this.jfields_OpenGLUtil();
        return this;
    }
    

    static getInstance(): OpenGLUtil | null {
        return OpenGLUtil.instance;
    }
    

    onSurfaceCreated_1(gl: GL10 | null): void {
        if (JThrowable.pending !== null) return;
        do {
            if (!this.created) {
                this.created = true;
                PreLogUtil.put(jstr(jnn(CommonLabels.getInstance()).START_LABEL) + jstr(JObject.jtoString(OpenGLCapabilities.getInstance())), this, jnn(this.renderStrings).ON_SURFACE_CREATED); if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            this.logUtil!.put(this.commonStrings!.EXCEPTION, this, this.renderStrings!.ON_SURFACE_CREATED, e); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    onSurfaceCreated_2(gl: GL10 | null, loadTextures: LoadTextures | null): void {
        if (JThrowable.pending !== null) return;
        do {
            jnn(loadTextures).load(gl); if (JThrowable.pending !== null) break;
            jnn(OpenGLLogUtil.getInstance()).logError_1(gl); if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            this.logUtil!.put(this.commonStrings!.EXCEPTION, this, this.renderStrings!.ON_SURFACE_CREATED, e); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    onSurfaceChanged(gl: GL10 | null, graphics: OpenGLESGraphics | null): void {
        if (JThrowable.pending !== null) return;
        if (!this.surfaceCreatedAndInitialized) {
            graphics!.init(); if (JThrowable.pending !== null) return;
            this.surfaceCreatedAndInitialized = true;
        } if (JThrowable.pending !== null) return;
        graphics!.update(); if (JThrowable.pending !== null) return;
        let progressCanvas: ProgressCanvas | null = ProgressCanvasFactory.getInstance(); if (JThrowable.pending !== null) return;
        progressCanvas!.update(graphics); if (JThrowable.pending !== null) return;
        jnp((changetype<OpenGLImageCache | null>(OpenGLImageCacheFactory.getInstance()))).update(gl); if (JThrowable.pending !== null) return;
        this.processRunnables(); if (JThrowable.pending !== null) return;
        this.set(gl); if (JThrowable.pending !== null) return;
    }
    

    addImage(image: Image | null): Image | null {
        if (JThrowable.pending !== null) return null;
        let encapsulateImage: Image | null = this.preResourceImageUtil!.encapsulate(image); if (JThrowable.pending !== null) return null;
        if (encapsulateImage != image) {
            {
                this.list!.add(encapsulateImage); if (JThrowable.pending !== null) return null;
            }
            return encapsulateImage;
        } if (JThrowable.pending !== null) return null;
        return image;
    }
    

    clear(): void {
        if (JThrowable.pending !== null) return;
        {
            this.list!.clear(); if (JThrowable.pending !== null) return;
        }
    }
    

    addRunnable(runnable: JRunnable | null): void {
        if (JThrowable.pending !== null) return;
        {
            if (!this.runnableList!.contains(runnable)) { if (JThrowable.pending !== null) return;
                this.runnableList!.add(runnable); if (JThrowable.pending !== null) return;
                this.displayInfoSingleton!.add(this.canvasStrings!.SCALED_IMAGES); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        }
    }
    

    processRunnables(): void {
        if (JThrowable.pending !== null) return;
        {
            let runnable: JRunnable | null = null;
            let size: i32 = this.runnableList!.size(); if (JThrowable.pending !== null) return;
            for (let index: i32 = 0; index < size; index++) {
                { const jt = changetype<JRunnable | null>(this.runnableList!.get(index)); if (JThrowable.pending !== null) return; runnable = jt; }; if (JThrowable.pending !== null) return;
                runnable!.run(); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
            this.runnableList!.clear(); if (JThrowable.pending !== null) return;
        }
    }
    

    set(gl: GL10 | null): void {
        if (JThrowable.pending !== null) return;
        let size: i32 = this.list!.size(); if (JThrowable.pending !== null) return;
        let image: OpenGLESImage | null = null;
        for (let index2: i32 = 0; index2 < size; index2++) {
            { const jt = changetype<OpenGLESImage | null>(this.list!.get(index2)); if (JThrowable.pending !== null) return; image = jt; }; if (JThrowable.pending !== null) return;
            image!.set(gl); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
}

