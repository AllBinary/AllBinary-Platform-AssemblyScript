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
// package org.allbinary.image
// import java.io.InputStream
// import javax.microedition.lcdui.Image
// import javax.microedition.lcdui.NullImage
// import org.allbinary.J2MEUtil
// import org.allbinary.TsUtil
// import org.allbinary.animation.image.LazyImageRotationAnimation
// import org.allbinary.canvas.GameGlobalsFactory
// import org.allbinary.canvas.Processor
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.string.CommonStrings
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.data.resource.ResourceUtil
// import org.allbinary.game.canvas.ABToGBUtil
// import org.allbinary.game.displayable.canvas.AllBinaryGameCanvas
// import org.allbinary.game.gd.resource.GDLazyResources
// import org.allbinary.game.gd.resource.GDResources
// import org.allbinary.graphics.canvas.transition.progress.ProgressCanvas
// import org.allbinary.graphics.canvas.transition.progress.ProgressCanvasFactory
// import org.allbinary.string.CommonSeps
// import org.allbinary.logic.string.StringUtil
// import org.allbinary.system.Memory
// import org.allbinary.thread.BaseImageLoadingProcessor
// import org.allbinary.thread.ConcurrentImageLoadingProcessor
// import org.allbinary.thread.SynchObject
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD
// import org.allbinary.logic.ABSystemWrapper

@global export class ImageCache extends ImageCacheBase {

    jclassName(): string {
        return "org.allbinary.image.ImageCache";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (ImageCache.jclinitDone) return;
        const jsaved = JThrowable.take(); ImageCache.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        ImageCache.jclinitDone = true;
        ImageCache.jclinit_NULL_IMAGE_CACHE(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_IMAGE_CACHE: ImageCache | null = null;
    static get NULL_IMAGE_CACHE(): ImageCache | null {
        ImageCache.jclinit();
        return ImageCache.jv_NULL_IMAGE_CACHE;
    }
    static set NULL_IMAGE_CACHE(value: ImageCache | null) {
        ImageCache.jclinit();
        ImageCache.jv_NULL_IMAGE_CACHE = value;
    }
    static jclinit_NULL_IMAGE_CACHE(): void {
        ImageCache.jv_NULL_IMAGE_CACHE = new ImageCache().jinit_ImageCache_0();
    }
    tsUtil: TsUtil | null = null;
    concurrentImageLoadingProcessor: BaseImageLoadingProcessor | null = null;
    commonStrings: CommonStrings | null = null;
    commonSeps: CommonSeps | null = null;
    resourceUtil: ResourceUtil | null = null;
    gameGlobalsFactory: GameGlobalsFactory | null = null;
    gdResources: GDResources | null = null;
    loadNowList: BasicArrayList | null = null;
    loadSoonList: BasicArrayList | null = null;
    loadList: BasicArrayList | null = null;
    loadAfterList: BasicArrayList | null = null;
    lock: SynchObject | null = null;
    firstTime: bool = false;
    totalLoaded: i32 = 0;
    progressEnded_f: bool = false;
    hasAnyLazyAnimationFactories: bool = false;
    processor: Processor | null = null;
    endProcessor: Processor | null = null;
    LOAD_IMAGE_FOR_ANIMATION: string | null = null;

    jfields_ImageCache(): void {
    this.tsUtil = TsUtil.getInstance();
    this.concurrentImageLoadingProcessor = new ConcurrentImageLoadingProcessor().jinit_ConcurrentImageLoadingProcessor_1(this);
    this.commonStrings = CommonStrings.getInstance();
    this.commonSeps = CommonSeps.getInstance();
    this.resourceUtil = ResourceUtil.getInstance();
    this.gameGlobalsFactory = GameGlobalsFactory.getInstance();
    this.gdResources = GDResources.getInstance();
    this.loadNowList = new BasicArrayListD().jinit_BasicArrayListD_0();
    this.loadSoonList = new BasicArrayListD().jinit_BasicArrayListD_0();
    this.loadList = new BasicArrayListD().jinit_BasicArrayListD_0();
    this.loadAfterList = new BasicArrayListD().jinit_BasicArrayListD_0();
    this.lock = new SynchObject().jinit_SynchObject_0();
    this.firstTime = true;
    this.totalLoaded = 0;
    this.progressEnded_f = false;
    this.hasAnyLazyAnimationFactories = false;
    this.processor = new FirstProcessor().jwithOuter_FirstProcessor(this).jinit_FirstProcessor_0();
    this.endProcessor = Processor.getInstance();
    this.LOAD_IMAGE_FOR_ANIMATION = "Load Image Animation";
    }
    

    jinit_ImageCache_0(): ImageCache {
        if (JThrowable.pending !== null) return this;
        super.jinit_ImageCacheBase_0();
        this.jfields_ImageCache();
        return this;
    }
    

    firstProcess(): void {
        if (JThrowable.pending !== null) return;
        let logUtil: LogUtil | null = LogUtil.getInstance(); if (JThrowable.pending !== null) return;
        let isHTML: bool = J2MEUtil.isHTML(); if (JThrowable.pending !== null) return;
        if (isHTML) {
            { const jt = Processor.getInstance(); if (JThrowable.pending !== null) return; this.processor = jt; }; if (JThrowable.pending !== null) return;
            { const jt = new HTMLEndProcessor().jwithOuter_HTMLEndProcessor(this).jinit_HTMLEndProcessor_0(); if (JThrowable.pending !== null) return; this.endProcessor = jt; }; if (JThrowable.pending !== null) return;
        } else {
            { const jt = new NotHTMLProcessor().jwithOuter_NotHTMLProcessor(this).jinit_NotHTMLProcessor_0(); if (JThrowable.pending !== null) return; this.processor = jt; }; if (JThrowable.pending !== null) return;
            { const jt = new NotHTMLEndProcessor().jwithOuter_NotHTMLEndProcessor(this).jinit_NotHTMLEndProcessor_0(); if (JThrowable.pending !== null) return; this.endProcessor = jt; }; if (JThrowable.pending !== null) return;
            do {
                this.runTask(); if (JThrowable.pending !== null) break;
            } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
                let e: JException | null = changetype<JException | null>(JThrowable.take());
                logUtil!.putF(this.commonStrings!.EXCEPTION, this, this.commonStrings!.END_METHOD_NAME); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    addListener(renderer: Object | null): void {
    }
    

    waitForLoadNow(): void {
        if (JThrowable.pending !== null) return;
        if (this.firstTime) {
            let abToGBUtil: ABToGBUtil | null = ABToGBUtil.getInstance(); if (JThrowable.pending !== null) return;
            let abCanvas: AllBinaryGameCanvas | null = changetype<AllBinaryGameCanvas | null>(abToGBUtil!.abCanvas);
            while ((this.loadNowList!.isEmpty() && (!abCanvas!.isInitialized() || (abCanvas!.isInitialized() && this.hasAnyLazyAnimationFactories)) && !this.progressEnded_f) && JThrowable.pending === null) {
                JThread.sleep(120); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
            this.firstTime = false;
        } if (JThrowable.pending !== null) return;
    }
    

    loadImageForAnimation(): void {
        if (JThrowable.pending !== null) return;
        let lazyImageRotationAnimation: LazyImageRotationAnimation | null = null;
        {
            if (this.loadNowList!.isEmpty()) { if (JThrowable.pending !== null) return;
                this.endProcessor!.process(); if (JThrowable.pending !== null) return;
                if (this.loadSoonList!.isEmpty()) { if (JThrowable.pending !== null) return;
                    if (this.loadAfterList!.isEmpty()) { if (JThrowable.pending !== null) return;
                        if (this.firstTime) {
                        } else if (this.gameGlobalsFactory!.newCanvas) {
                        } else {
                            this.loadNextImage(); if (JThrowable.pending !== null) return;
                        } if (JThrowable.pending !== null) return;
                        return;
                    } else { if (JThrowable.pending !== null) return;
                        { const jt = changetype<LazyImageRotationAnimation | null>(this.loadAfterList!.get(0)); if (JThrowable.pending !== null) return; lazyImageRotationAnimation = jt; }; if (JThrowable.pending !== null) return;
                        if (this.loadImageForLazyAnimation(lazyImageRotationAnimation)) { if (JThrowable.pending !== null) return;
                            this.loadAfterList!.remove(lazyImageRotationAnimation); if (JThrowable.pending !== null) return;
                        } if (JThrowable.pending !== null) return;
                    } if (JThrowable.pending !== null) return;
                } else { if (JThrowable.pending !== null) return;
                    { const jt = changetype<LazyImageRotationAnimation | null>(this.loadSoonList!.get(0)); if (JThrowable.pending !== null) return; lazyImageRotationAnimation = jt; }; if (JThrowable.pending !== null) return;
                    if (this.loadImageForLazyAnimation(lazyImageRotationAnimation)) { if (JThrowable.pending !== null) return;
                        this.loadSoonList!.remove(lazyImageRotationAnimation); if (JThrowable.pending !== null) return;
                    } if (JThrowable.pending !== null) return;
                } if (JThrowable.pending !== null) return;
                return;
            } if (JThrowable.pending !== null) return;
            { const jt = changetype<LazyImageRotationAnimation | null>(this.loadNowList!.get(0)); if (JThrowable.pending !== null) return; lazyImageRotationAnimation = jt; }; if (JThrowable.pending !== null) return;
        }
        if (this.loadImageForLazyAnimation(lazyImageRotationAnimation)) { if (JThrowable.pending !== null) return;
            {
                this.loadNowList!.remove(lazyImageRotationAnimation); if (JThrowable.pending !== null) return;
            }
            if (lazyImageRotationAnimation!.layoutIndex != 0) {
                let list: BasicArrayList | null = this.getAssociated(lazyImageRotationAnimation); if (JThrowable.pending !== null) return;
                {
                    let size: i32 = list!.size(); if (JThrowable.pending !== null) return;
                    if (size > 0) {
                        this.loadSoonList!.addAllList(list); if (JThrowable.pending !== null) return;
                    } if (JThrowable.pending !== null) return;
                }
            } if (JThrowable.pending !== null) return;
            let progressCanvas: ProgressCanvas | null = ProgressCanvasFactory.getInstance(); if (JThrowable.pending !== null) return;
            let isHTML: bool = J2MEUtil.isHTML(); if (JThrowable.pending !== null) return;
            if (this.loadNowList!.isEmpty() && (!isHTML || this.firstTime)) { if (JThrowable.pending !== null) return;
                progressCanvas!.endFromInitialLazyLoadingComplete(); if (JThrowable.pending !== null) return;
            } else { if (JThrowable.pending !== null) return;
                if (this.totalLoaded % 10 == 0) { if (JThrowable.pending !== null) return;
                    progressCanvas!.addNormalPortion(1, this.LOAD_IMAGE_FOR_ANIMATION); if (JThrowable.pending !== null) return;
                } if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    loadImages(): void {
        if (JThrowable.pending !== null) return;
        while ((!this.loadList!.isEmpty() || !this.loadNowList!.isEmpty()) && JThrowable.pending === null) {
            this.loadImageForAnimations(); if (JThrowable.pending !== null) return;
            this.loadNextImage(); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    loadImageForAnimations(): void {
        if (JThrowable.pending !== null) return;
        while ((!this.loadNowList!.isEmpty()) && JThrowable.pending === null) {
            this.loadImageForAnimation(); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    loadRemainingAnimations(): void {
        if (JThrowable.pending !== null) return;
        while ((!this.loadAfterList!.isEmpty() || !this.loadNowList!.isEmpty()) && JThrowable.pending === null) {
            while ((!this.loadNowList!.isEmpty()) && JThrowable.pending === null) {
                this.loadImageForAnimation(); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
            let lazyImageRotationAnimation: LazyImageRotationAnimation | null = null;
            {
                if (!this.loadAfterList!.isEmpty()) { if (JThrowable.pending !== null) return;
                    { const jt = changetype<LazyImageRotationAnimation | null>(this.loadAfterList!.removeAt(0)); if (JThrowable.pending !== null) return; lazyImageRotationAnimation = jt; }; if (JThrowable.pending !== null) return;
                } if (JThrowable.pending !== null) return;
            }
            if (lazyImageRotationAnimation != null) {
                this.loadImageForLazyAnimation(lazyImageRotationAnimation); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    loadImageForLazyAnimation(lazyImageRotationAnimation: LazyImageRotationAnimation | null): bool {
        if (JThrowable.pending !== null) return false;
        let image: Image | null = lazyImageRotationAnimation!.animationInterfaceFactoryInterface!.getImage(); if (JThrowable.pending !== null) return false;
        if (this.loadImage(image)) { if (JThrowable.pending !== null) return false;
            lazyImageRotationAnimation!.setRealAnimation(); if (JThrowable.pending !== null) return false;
            return true;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    loadNextImage(): void {
        if (JThrowable.pending !== null) return;
        let image: Image | null = null;
        {
            if (this.loadList!.size() == 0) { if (JThrowable.pending !== null) return;
                return;
            } if (JThrowable.pending !== null) return;
            { const jt = changetype<Image | null>(this.loadList!.removeAt(0)); if (JThrowable.pending !== null) return; image = jt; }; if (JThrowable.pending !== null) return;
        }
        this.loadImage(image); if (JThrowable.pending !== null) return;
    }
    

    loadImage(image: Image | null): bool {
        if (JThrowable.pending !== null) return false;
        if (image!.isReady()) { if (JThrowable.pending !== null) return false;
            return true;
        } else { if (JThrowable.pending !== null) return false;
            if (image!.getImage() != null) { if (JThrowable.pending !== null) return false;
                if (image!.setReady()) { if (JThrowable.pending !== null) return false;
                    if (image!.isReady()) { if (JThrowable.pending !== null) return false;
                        this.totalLoaded++;
                        return true;
                    } if (JThrowable.pending !== null) return false;
                } if (JThrowable.pending !== null) return false;
            } else { if (JThrowable.pending !== null) return false;
                let key: string | null = image!.getName(); if (JThrowable.pending !== null) return false;
                let image2: Image | null = this.creatImage(key); if (JThrowable.pending !== null) return false;
                if (image2!.isReady()) { if (JThrowable.pending !== null) return false;
                    this.init_2(image, image2); if (JThrowable.pending !== null) return false;
                    return true;
                } else { if (JThrowable.pending !== null) return false;
                    image!.setImage(image2!.getImage()); if (JThrowable.pending !== null) return false;
                } if (JThrowable.pending !== null) return false;
            } if (JThrowable.pending !== null) return false;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    init_2(image: Image | null, image2: Image | null): void {
        if (JThrowable.pending !== null) return;
        image!.init(image2!.getImage()); if (JThrowable.pending !== null) return;
    }
    

    creatImage(key: string | null): Image | null {
        if (JThrowable.pending !== null) return null;
        let inputStream: JInputStream | null = this.resourceUtil!.getResourceAsStream(key); if (JThrowable.pending !== null) return null;
        let image: Image | null = jnp<ImageFactory | null>(ImageFactory.getInstance()).createImageFromInputStream_1(inputStream); if (JThrowable.pending !== null) return null;
        image!.setName(key); if (JThrowable.pending !== null) return null;
        return image;
    }
    

    get(caller: string | null, width: i32, height: i32): Image | null {
        if (JThrowable.pending !== null) return null;
        let foundIndex: i32 = this.getIndexWH(width, height); if (JThrowable.pending !== null) return null;
        let image: Image | null = this.getFromAvailable(foundIndex, width, height); if (JThrowable.pending !== null) return null;
        if (image == NullImage.NULL_IMAGE) {
            this.volume += width * height;
            if (this.volume > 32000) {
                this.tsUtil!.gc(); if (JThrowable.pending !== null) return null;
                this.volume = 0;
            } if (JThrowable.pending !== null) return null;
            { const jt = this.createImage(caller, width, height); if (JThrowable.pending !== null) return null; image = jt; }; if (JThrowable.pending !== null) return null;
            if (this.nextIndex > this.widths!.length - 1) {
                if (foundIndex == -1) {
                    foundIndex = this.nextIndex;
                    JArrays.put(this.widths, this.nextIndex, width); if (JThrowable.pending !== null) return null;
                    JArrays.put(this.heights, this.nextIndex, height); if (JThrowable.pending !== null) return null;
                    this.nextIndex++;
                } if (JThrowable.pending !== null) return null;
                jnp(JArrays.get(this.listOfList, foundIndex)).add(image); if (JThrowable.pending !== null) return null;
            } if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return image;
    }
    

    getWithKey(key: Object | null): Image | null {
        if (JThrowable.pending !== null) return null;
        let image: Image | null = this.getImage(key); if (JThrowable.pending !== null) return null;
        if (image == NullImage.NULL_IMAGE) {
            let inputStream: JInputStream | null = null;
            do {
                { const jt = this.createImageFromInputStream(key, inputStream); if (JThrowable.pending !== null) break; image = jt; }; if (JThrowable.pending !== null) break;
            } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
                let e: JException | null = changetype<JException | null>(JThrowable.take());
                this.logUtil!.put("Exception: Trying Again After GC", this, this.commonStrings!.GET, e); if (JThrowable.pending !== null) return null;
                this.logUtil!.putF(JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append("InputStream: ")).append(jnp<StringUtil | null>(StringUtil.getInstance()).toString1(inputStream))), this, this.commonStrings!.GET); if (JThrowable.pending !== null) return null;
                this.tsUtil!.gc(); if (JThrowable.pending !== null) return null;
                this.tsUtil!.gc(); if (JThrowable.pending !== null) return null;
                this.logUtil!.putF(Memory.getInfo(), this, this.commonStrings!.GET); if (JThrowable.pending !== null) return null;
                JThread.sleep(100); if (JThrowable.pending !== null) return null;
                { const jt = this.createImageFromInputStream(key, inputStream); if (JThrowable.pending !== null) return null; image = jt; }; if (JThrowable.pending !== null) return null;
            } if (JThrowable.pending !== null) return null;
            this.hashtable!.put(key, image); if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return image;
    }
    

    getIndex(key: Object | null): i32 {
        if (JThrowable.pending !== null) return 0;
        let gdResources: GDResources | null = GDResources.getInstance(); if (JThrowable.pending !== null) return 0;
        let resourceStringArray: StaticArray<string | null> | null = gdResources!.resourceStringArray;
        let size: i32 = resourceStringArray!.length;
        for (let index: i32 = 0; index < size; index++) {
            if (changetype<Object | null>(JArrays.get(resourceStringArray, index)) == key) { if (JThrowable.pending !== null) return 0;
                return index;
            } if (JThrowable.pending !== null) return 0;
        } if (JThrowable.pending !== null) return 0;
        this.logUtil!.putF(JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append("unable to find key: ")).append(jnp<StringUtil | null>(StringUtil.getInstance()).toString1(key))), this, this.commonStrings!.RUN); if (JThrowable.pending !== null) return 0;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return 0; }
        return 0;
    }
    

    createImageFromInputStream(key: Object | null, inputStream: JInputStream | null): Image | null {
        if (JThrowable.pending !== null) return null;
        let gdLazyResources: GDLazyResources | null = GDLazyResources.getInstance(); if (JThrowable.pending !== null) return null;
        let resourceStringArray: StaticArray<string | null> | null = gdLazyResources!.requiredResourcesBeforeLoadingArray;
        let size: i32 = resourceStringArray!.length;
        for (let index: i32 = 0; index < size; index++) {
            if (key == changetype<Object | null>(JArrays.get(resourceStringArray, index))) { if (JThrowable.pending !== null) return null;
                return this.creatImage(changetype<string | null>(key));
            } if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        this.runTask(); if (JThrowable.pending !== null) return null;
        let index: i32 = this.getIndex(key); if (JThrowable.pending !== null) return null;
        let width: i32 = JArrays.get(gdLazyResources!.imageResourceWidthArray, index); if (JThrowable.pending !== null) return null;
        let height: i32 = JArrays.get(gdLazyResources!.imageResourceHeightArray, index); if (JThrowable.pending !== null) return null;
        let image: Image | null = this.createImageLater(changetype<string | null>(key), width, height); if (JThrowable.pending !== null) return null;
        {
            this.loadList!.add(image); if (JThrowable.pending !== null) return null;
        }
        return image;
    }
    

    createImageLater(key: string | null, width: i32, height: i32): Image | null {
        if (JThrowable.pending !== null) return null;
        return Image.createImageLater(key, width, height);
    }
    

    getAssociated(lazyImageRotationAnimation: LazyImageRotationAnimation | null): BasicArrayList | null {
        if (JThrowable.pending !== null) return null;
        let list: BasicArrayList | null = new BasicArrayListD().jinit_BasicArrayListD_0(); if (JThrowable.pending !== null) return null;
        {
            let lazyImageRotationAnimation2: LazyImageRotationAnimation | null = null;
            let size: i32 = this.loadAfterList!.size(); if (JThrowable.pending !== null) return null;
            for (let index: i32 = 0; index < size; index++) {
                { const jt = changetype<LazyImageRotationAnimation | null>(this.loadAfterList!.get(index)); if (JThrowable.pending !== null) return null; lazyImageRotationAnimation2 = jt; }; if (JThrowable.pending !== null) return null;
                if (lazyImageRotationAnimation2!.instanceId == lazyImageRotationAnimation!.instanceId) {
                    list!.add(lazyImageRotationAnimation2); if (JThrowable.pending !== null) return null;
                } if (JThrowable.pending !== null) return null;
            } if (JThrowable.pending !== null) return null;
            let size2: i32 = list!.size(); if (JThrowable.pending !== null) return null;
            for (let index: i32 = 0; index < size2; index++) {
                this.loadAfterList!.remove(list!.get(index)); if (JThrowable.pending !== null) return null;
            } if (JThrowable.pending !== null) return null;
        }
        return list;
    }
    

    add(lazyImageRotationAnimation: LazyImageRotationAnimation | null): void {
        if (JThrowable.pending !== null) return;
        {
            this.loadAfterList!.add(lazyImageRotationAnimation); if (JThrowable.pending !== null) return;
        }
    }
    

    insertFirst(lazyImageRotationAnimation: LazyImageRotationAnimation | null): void {
        if (JThrowable.pending !== null) return;
        if (this.loadNowList!.contains(lazyImageRotationAnimation)) { if (JThrowable.pending !== null) return;
        } else { if (JThrowable.pending !== null) return;
            {
                this.loadNowList!.add(lazyImageRotationAnimation); if (JThrowable.pending !== null) return;
                this.loadAfterList!.remove(lazyImageRotationAnimation); if (JThrowable.pending !== null) return;
            }
        } if (JThrowable.pending !== null) return;
        this.runTask(); if (JThrowable.pending !== null) return;
    }
    

    progressEnded(): void {
        if (JThrowable.pending !== null) return;
        this.progressEnded_f = true;
    }
    

    runTask(): void {
        if (JThrowable.pending !== null) return;
        this.processor!.process(); if (JThrowable.pending !== null) return;
    }
    

    initProgress(): void {
        if (JThrowable.pending !== null) return;
        if (this.firstTime) {
            this.firstTime = false;
        }
    }
    

    isLazy(): bool {
        return true;
    }
}

@global export class NotHTMLProcessor extends Processor {

    jclassName(): string {
        return "org.allbinary.image.NotHTMLProcessor";
    }
    jouter_NotHTMLProcessor: ImageCache | null = null;
    jwithOuter_NotHTMLProcessor(outer: ImageCache | null): NotHTMLProcessor {
        this.jouter_NotHTMLProcessor = outer;
        return this;
    }

    jinit_NotHTMLProcessor_0(): NotHTMLProcessor {
        super.jinit_Processor_0();
        return this;
    }
        

        process(): void {
            if (JThrowable.pending !== null) return;
            this.jouter_NotHTMLProcessor!.concurrentImageLoadingProcessor!.runTask(); if (JThrowable.pending !== null) return;
        }
}

@global export class NotHTMLEndProcessor extends Processor {

    jclassName(): string {
        return "org.allbinary.image.NotHTMLEndProcessor";
    }
    jouter_NotHTMLEndProcessor: ImageCache | null = null;
    jwithOuter_NotHTMLEndProcessor(outer: ImageCache | null): NotHTMLEndProcessor {
        this.jouter_NotHTMLEndProcessor = outer;
        return this;
    }

    jinit_NotHTMLEndProcessor_0(): NotHTMLEndProcessor {
        super.jinit_Processor_0();
        return this;
    }
        

        process(): void {
            if (JThrowable.pending !== null) return;
            let progressCanvas: ProgressCanvas | null = ProgressCanvasFactory.getInstance(); if (JThrowable.pending !== null) return;
            progressCanvas!.endIfPaintedSinceStart(); if (JThrowable.pending !== null) return;
        }
}

@global export class HTMLEndProcessor extends Processor {

    jclassName(): string {
        return "org.allbinary.image.HTMLEndProcessor";
    }
    jouter_HTMLEndProcessor: ImageCache | null = null;
    jwithOuter_HTMLEndProcessor(outer: ImageCache | null): HTMLEndProcessor {
        this.jouter_HTMLEndProcessor = outer;
        return this;
    }

    jinit_HTMLEndProcessor_0(): HTMLEndProcessor {
        super.jinit_Processor_0();
        return this;
    }
        

        process(): void {
            if (JThrowable.pending !== null) return;
            let size: i32 = this.jouter_HTMLEndProcessor!.gdResources!.currentLayoutRequiredTotal;
            if (size == 0) {
                let progressCanvas: ProgressCanvas | null = ProgressCanvasFactory.getInstance(); if (JThrowable.pending !== null) return;
                progressCanvas!.endIfPaintedSinceStart(); if (JThrowable.pending !== null) return;
            } else if (this.jouter_HTMLEndProcessor!.totalLoaded > size / 12) { if (JThrowable.pending !== null) return;
                let progressCanvas: ProgressCanvas | null = ProgressCanvasFactory.getInstance(); if (JThrowable.pending !== null) return;
                progressCanvas!.endIfPaintedSinceStart(); if (JThrowable.pending !== null) return;
                { const jt = new NotHTMLEndProcessor().jwithOuter_NotHTMLEndProcessor(this.jouter_HTMLEndProcessor).jinit_NotHTMLEndProcessor_0(); if (JThrowable.pending !== null) return; this.jouter_HTMLEndProcessor!.endProcessor = jt; }; if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        }
}

@global export class FirstProcessor extends Processor {

    jclassName(): string {
        return "org.allbinary.image.FirstProcessor";
    }
    jouter_FirstProcessor: ImageCache | null = null;
    jwithOuter_FirstProcessor(outer: ImageCache | null): FirstProcessor {
        this.jouter_FirstProcessor = outer;
        return this;
    }

    jinit_FirstProcessor_0(): FirstProcessor {
        super.jinit_Processor_0();
        return this;
    }
        

        process(): void {
            if (JThrowable.pending !== null) return;
            this.jouter_FirstProcessor!.firstProcess(); if (JThrowable.pending !== null) return;
        }
}

