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
        super.jinit_ImageCacheBase_0();
        this.jfields_ImageCache();
        return this;
    }
    

    firstProcess(): void {
        let logUtil: LogUtil | null = LogUtil.getInstance(); if (JThrowable.pending !== null) return;
        let isHTML: bool = J2MEUtil.isHTML(); if (JThrowable.pending !== null) return;
        if (isHTML) {
            this.processor = Processor.getInstance(); if (JThrowable.pending !== null) return;
            this.endProcessor = new HTMLEndProcessor().jwithOuter_HTMLEndProcessor(this).jinit_HTMLEndProcessor_0(); if (JThrowable.pending !== null) return;
        } else {
            this.processor = new NotHTMLProcessor().jwithOuter_NotHTMLProcessor(this).jinit_NotHTMLProcessor_0(); if (JThrowable.pending !== null) return;
            this.endProcessor = new NotHTMLEndProcessor().jwithOuter_NotHTMLEndProcessor(this).jinit_NotHTMLEndProcessor_0(); if (JThrowable.pending !== null) return;
            do {
                this.runTask(); if (JThrowable.pending !== null) break;
            } while (false); if (JThrowable.pending != null) {
                let e: JException | null = changetype<JException | null>(JThrowable.take());
                logUtil!.putF(this.commonStrings!.EXCEPTION, this, this.commonStrings!.END_METHOD_NAME); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    addListener(renderer: Object | null): void {
    }
    

    waitForLoadNow(): void {
        if (this.firstTime) {
            let abToGBUtil: ABToGBUtil | null = ABToGBUtil.getInstance(); if (JThrowable.pending !== null) return;
            let abCanvas: AllBinaryGameCanvas | null = changetype<AllBinaryGameCanvas | null>(abToGBUtil!.abCanvas);
            while (this.loadNowList!.isEmpty() && (!abCanvas!.isInitialized() || (abCanvas!.isInitialized() && this.hasAnyLazyAnimationFactories)) && !this.progressEnded_f) {
                JThread.sleep(120); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
            this.firstTime = false;
        } if (JThrowable.pending !== null) return;
    }
    

    loadImageForAnimation(): void {
        let lazyImageRotationAnimation: LazyImageRotationAnimation | null = null;
        {
            if (this.loadNowList!.isEmpty()) {
                this.endProcessor!.process(); if (JThrowable.pending !== null) return;
                if (this.loadSoonList!.isEmpty()) {
                    if (this.loadAfterList!.isEmpty()) {
                        if (this.firstTime) {
                        } else if (this.gameGlobalsFactory!.newCanvas) {
                        } else {
                            this.loadNextImage(); if (JThrowable.pending !== null) return;
                        } if (JThrowable.pending !== null) return;
                        return;
                    } else {
                        lazyImageRotationAnimation = changetype<LazyImageRotationAnimation | null>(this.loadAfterList!.get(0)); if (JThrowable.pending !== null) return;
                        if (this.loadImageForLazyAnimation(lazyImageRotationAnimation)) {
                            this.loadAfterList!.remove(lazyImageRotationAnimation); if (JThrowable.pending !== null) return;
                        } if (JThrowable.pending !== null) return;
                    } if (JThrowable.pending !== null) return;
                } else {
                    lazyImageRotationAnimation = changetype<LazyImageRotationAnimation | null>(this.loadSoonList!.get(0)); if (JThrowable.pending !== null) return;
                    if (this.loadImageForLazyAnimation(lazyImageRotationAnimation)) {
                        this.loadSoonList!.remove(lazyImageRotationAnimation); if (JThrowable.pending !== null) return;
                    } if (JThrowable.pending !== null) return;
                } if (JThrowable.pending !== null) return;
                return;
            } if (JThrowable.pending !== null) return;
            lazyImageRotationAnimation = changetype<LazyImageRotationAnimation | null>(this.loadNowList!.get(0)); if (JThrowable.pending !== null) return;
        }
        if (this.loadImageForLazyAnimation(lazyImageRotationAnimation)) {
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
            if (this.loadNowList!.isEmpty() && (!isHTML || this.firstTime)) {
                progressCanvas!.endFromInitialLazyLoadingComplete(); if (JThrowable.pending !== null) return;
            } else {
                if (this.totalLoaded % 10 == 0) {
                    progressCanvas!.addNormalPortion(1, this.LOAD_IMAGE_FOR_ANIMATION); if (JThrowable.pending !== null) return;
                } if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    loadImages(): void {
        while (!this.loadList!.isEmpty() || !this.loadNowList!.isEmpty()) {
            this.loadImageForAnimations(); if (JThrowable.pending !== null) return;
            this.loadNextImage(); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    loadImageForAnimations(): void {
        while (!this.loadNowList!.isEmpty()) {
            this.loadImageForAnimation(); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    loadRemainingAnimations(): void {
        while (!this.loadAfterList!.isEmpty() || !this.loadNowList!.isEmpty()) {
            while (!this.loadNowList!.isEmpty()) {
                this.loadImageForAnimation(); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
            let lazyImageRotationAnimation: LazyImageRotationAnimation | null = null;
            {
                if (!this.loadAfterList!.isEmpty()) {
                    lazyImageRotationAnimation = changetype<LazyImageRotationAnimation | null>(this.loadAfterList!.removeAt(0)); if (JThrowable.pending !== null) return;
                } if (JThrowable.pending !== null) return;
            }
            if (lazyImageRotationAnimation != null) {
                this.loadImageForLazyAnimation(lazyImageRotationAnimation); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    loadImageForLazyAnimation(lazyImageRotationAnimation: LazyImageRotationAnimation | null): bool {
        let image: Image | null = lazyImageRotationAnimation!.animationInterfaceFactoryInterface!.getImage(); if (JThrowable.pending !== null) return false;
        if (this.loadImage(image)) {
            lazyImageRotationAnimation!.setRealAnimation(); if (JThrowable.pending !== null) return false;
            return true;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    loadNextImage(): void {
        let image: Image | null = null;
        {
            if (this.loadList!.size() == 0) {
                return;
            } if (JThrowable.pending !== null) return;
            image = changetype<Image | null>(this.loadList!.removeAt(0)); if (JThrowable.pending !== null) return;
        }
        this.loadImage(image); if (JThrowable.pending !== null) return;
    }
    

    loadImage(image: Image | null): bool {
        if (image!.isReady()) {
            return true;
        } else {
            if (image!.getImage() != null) {
                if (image!.setReady()) {
                    if (image!.isReady()) {
                        this.totalLoaded++;
                        return true;
                    } if (JThrowable.pending !== null) return false;
                } if (JThrowable.pending !== null) return false;
            } else {
                let key: string | null = image!.getName(); if (JThrowable.pending !== null) return false;
                let image2: Image | null = this.creatImage(key); if (JThrowable.pending !== null) return false;
                if (image2!.isReady()) {
                    this.init_2(image, image2); if (JThrowable.pending !== null) return false;
                    return true;
                } else {
                    image!.setImage(image2!.getImage()); if (JThrowable.pending !== null) return false;
                } if (JThrowable.pending !== null) return false;
            } if (JThrowable.pending !== null) return false;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    init_2(image: Image | null, image2: Image | null): void {
        image!.init(image2!.getImage()); if (JThrowable.pending !== null) return;
    }
    

    creatImage(key: string | null): Image | null {
        let inputStream: JInputStream | null = this.resourceUtil!.getResourceAsStream(key); if (JThrowable.pending !== null) return null;
        let image: Image | null = ImageFactory.getInstance()!.createImageFromInputStream_1(inputStream); if (JThrowable.pending !== null) return null;
        image!.setName(key); if (JThrowable.pending !== null) return null;
        return image;
    }
    

    get(caller: string | null, width: i32, height: i32): Image | null {
        let foundIndex: i32 = this.getIndexWH(width, height); if (JThrowable.pending !== null) return null;
        let image: Image | null = this.getFromAvailable(foundIndex, width, height); if (JThrowable.pending !== null) return null;
        if (image == NullImage.NULL_IMAGE) {
            this.volume += width * height;
            if (this.volume > 32000) {
                this.tsUtil!.gc(); if (JThrowable.pending !== null) return null;
                this.volume = 0;
            } if (JThrowable.pending !== null) return null;
            image = this.createImage(caller, width, height); if (JThrowable.pending !== null) return null;
            if (this.nextIndex > this.widths!.length - 1) {
                if (foundIndex == -1) {
                    foundIndex = this.nextIndex;
                    this.widths![this.nextIndex] = width;
                    this.heights![this.nextIndex] = height;
                    this.nextIndex++;
                }
                this.listOfList![foundIndex]!.add(image); if (JThrowable.pending !== null) return null;
            } if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return image;
    }
    

    getWithKey(key: Object | null): Image | null {
        let image: Image | null = this.getImage(key); if (JThrowable.pending !== null) return null;
        if (image == NullImage.NULL_IMAGE) {
            let inputStream: JInputStream | null = null;
            do {
                image = this.createImageFromInputStream(key, inputStream); if (JThrowable.pending !== null) break;
            } while (false); if (JThrowable.pending != null) {
                let e: JException | null = changetype<JException | null>(JThrowable.take());
                this.logUtil!.put("Exception: Trying Again After GC", this, this.commonStrings!.GET, e); if (JThrowable.pending !== null) return null;
                this.logUtil!.putF(JObject.jtoString(new StringMaker().jinit_StringMaker_0()!.append("InputStream: ")!.append(StringUtil.getInstance()!.toString1(inputStream))), this, this.commonStrings!.GET); if (JThrowable.pending !== null) return null;
                this.tsUtil!.gc(); if (JThrowable.pending !== null) return null;
                this.tsUtil!.gc(); if (JThrowable.pending !== null) return null;
                this.logUtil!.putF(Memory.getInfo(), this, this.commonStrings!.GET); if (JThrowable.pending !== null) return null;
                JThread.sleep(100); if (JThrowable.pending !== null) return null;
                image = this.createImageFromInputStream(key, inputStream); if (JThrowable.pending !== null) return null;
            } if (JThrowable.pending !== null) return null;
            this.hashtable!.put(key, image); if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return image;
    }
    

    getIndex(key: Object | null): i32 {
        let gdResources: GDResources | null = GDResources.getInstance(); if (JThrowable.pending !== null) return 0;
        let resourceStringArray: StaticArray<string | null> | null = gdResources!.resourceStringArray;
        let size: i32 = resourceStringArray!.length;
        for (let index: i32 = 0; index < size; index++) {
            if (changetype<Object | null>(resourceStringArray![index]) == key) {
                return index;
            }
        }
        this.logUtil!.putF(JObject.jtoString(new StringMaker().jinit_StringMaker_0()!.append("unable to find key: ")!.append(StringUtil.getInstance()!.toString1(key))), this, this.commonStrings!.RUN); if (JThrowable.pending !== null) return 0;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return 0; }
        return 0;
    }
    

    createImageFromInputStream(key: Object | null, inputStream: JInputStream | null): Image | null {
        let gdLazyResources: GDLazyResources | null = GDLazyResources.getInstance(); if (JThrowable.pending !== null) return null;
        let resourceStringArray: StaticArray<string | null> | null = gdLazyResources!.requiredResourcesBeforeLoadingArray;
        let size: i32 = resourceStringArray!.length;
        for (let index: i32 = 0; index < size; index++) {
            if (key == changetype<Object | null>(resourceStringArray![index])) {
                return this.creatImage(changetype<string | null>(key));
            } if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        this.runTask(); if (JThrowable.pending !== null) return null;
        let index: i32 = this.getIndex(key); if (JThrowable.pending !== null) return null;
        let width: i32 = gdLazyResources!.imageResourceWidthArray![index];
        let height: i32 = gdLazyResources!.imageResourceHeightArray![index];
        let image: Image | null = this.createImageLater(changetype<string | null>(key), width, height); if (JThrowable.pending !== null) return null;
        {
            this.loadList!.add(image); if (JThrowable.pending !== null) return null;
        }
        return image;
    }
    

    createImageLater(key: string | null, width: i32, height: i32): Image | null {
        return Image.createImageLater(key, width, height);
    }
    

    getAssociated(lazyImageRotationAnimation: LazyImageRotationAnimation | null): BasicArrayList | null {
        let list: BasicArrayList | null = new BasicArrayListD().jinit_BasicArrayListD_0(); if (JThrowable.pending !== null) return null;
        {
            let lazyImageRotationAnimation2: LazyImageRotationAnimation | null = null;
            let size: i32 = this.loadAfterList!.size(); if (JThrowable.pending !== null) return null;
            for (let index: i32 = 0; index < size; index++) {
                lazyImageRotationAnimation2 = changetype<LazyImageRotationAnimation | null>(this.loadAfterList!.get(index)); if (JThrowable.pending !== null) return null;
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
        {
            this.loadAfterList!.add(lazyImageRotationAnimation); if (JThrowable.pending !== null) return;
        }
    }
    

    insertFirst(lazyImageRotationAnimation: LazyImageRotationAnimation | null): void {
        if (this.loadNowList!.contains(lazyImageRotationAnimation)) {
        } else {
            {
                this.loadNowList!.add(lazyImageRotationAnimation); if (JThrowable.pending !== null) return;
                this.loadAfterList!.remove(lazyImageRotationAnimation); if (JThrowable.pending !== null) return;
            }
        } if (JThrowable.pending !== null) return;
        this.runTask(); if (JThrowable.pending !== null) return;
    }
    

    progressEnded(): void {
        this.progressEnded_f = true;
    }
    

    runTask(): void {
        this.processor!.process(); if (JThrowable.pending !== null) return;
    }
    

    initProgress(): void {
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
            let size: i32 = this.jouter_HTMLEndProcessor!.gdResources!.currentLayoutRequiredTotal;
            if (size == 0) {
                let progressCanvas: ProgressCanvas | null = ProgressCanvasFactory.getInstance(); if (JThrowable.pending !== null) return;
                progressCanvas!.endIfPaintedSinceStart(); if (JThrowable.pending !== null) return;
            } else if (this.jouter_HTMLEndProcessor!.totalLoaded > size / 12) {
                let progressCanvas: ProgressCanvas | null = ProgressCanvasFactory.getInstance(); if (JThrowable.pending !== null) return;
                progressCanvas!.endIfPaintedSinceStart(); if (JThrowable.pending !== null) return;
                this.jouter_HTMLEndProcessor!.endProcessor = new NotHTMLEndProcessor().jwithOuter_NotHTMLEndProcessor(this.jouter_HTMLEndProcessor).jinit_NotHTMLEndProcessor_0(); if (JThrowable.pending !== null) return;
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
            this.jouter_FirstProcessor!.firstProcess(); if (JThrowable.pending !== null) return;
        }
}

