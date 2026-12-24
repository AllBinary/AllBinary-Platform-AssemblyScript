/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2022 AllBinary 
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
// package org.allbinary.thread
// import org.allbinary.graphics.canvas.transition.progress.ProgressCanvas
// import org.allbinary.graphics.canvas.transition.progress.ProgressCanvasFactory
// import org.allbinary.image.ImageCache
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.string.CommonStrings

@global export class ConcurrentImageLoadingProcessor extends BaseImageLoadingProcessor {

    jclassName(): string {
        return "org.allbinary.thread.ConcurrentImageLoadingProcessor";
    }
    logUtil: LogUtil | null = null;
    runnable: ABRunnable | null = null;

    jfields_ConcurrentImageLoadingProcessor(): void {
    this.logUtil = LogUtil.getInstance();
    
    }
    

    jinit_ConcurrentImageLoadingProcessor_1(imageCache: ImageCache | null): ConcurrentImageLoadingProcessor {
        if (JThrowable.pending !== null) return this;
        super.jinit_BaseImageLoadingProcessor_0();
        this.jfields_ConcurrentImageLoadingProcessor();
        { const jt = new ImageCacheRunnable().jwithOuter_ImageCacheRunnable(this).jinit_ImageCacheRunnable_1(imageCache); if (JThrowable.pending !== null) return this; this.runnable = jt; }; if (JThrowable.pending !== null) return this;
        return this;
    }
    

    runTask(): void {
        if (JThrowable.pending !== null) return;
        if (!this.runnable!.isRunning()) { if (JThrowable.pending !== null) return;
            jnp<ThreadPool | null>(ImageThreadPool.getInstance()).runTask(this.runnable); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
}

@global export class ImageCacheRunnable extends ABRunnable {

    jclassName(): string {
        return "org.allbinary.thread.ImageCacheRunnable";
    }
    jouter_ImageCacheRunnable: ConcurrentImageLoadingProcessor | null = null;
    jwithOuter_ImageCacheRunnable(outer: ConcurrentImageLoadingProcessor | null): ImageCacheRunnable {
        this.jouter_ImageCacheRunnable = outer;
        return this;
    }
    imageCache: ImageCache | null = null;

    jfields_ImageCacheRunnable(): void {
        
    }
        

        jinit_ImageCacheRunnable_1(imageCache: ImageCache | null): ImageCacheRunnable {
            if (JThrowable.pending !== null) return this;
            super.jinit_ABRunnable_0();
            this.jfields_ImageCacheRunnable();
            this.imageCache = imageCache;
            return this;
        }
        

        run(): void {
            if (JThrowable.pending !== null) return;
            let logUtil: LogUtil | null = LogUtil.getInstance(); if (JThrowable.pending !== null) return;
            do {
                this.setRunning(true); if (JThrowable.pending !== null) break;
                jnn(this.imageCache).waitForLoadNow(); if (JThrowable.pending !== null) break;
                jnn(this.imageCache).loadImages(); if (JThrowable.pending !== null) break;
                jnn(this.imageCache).loadRemainingAnimations(); if (JThrowable.pending !== null) break;
                this.setRunning(false); if (JThrowable.pending !== null) break;
                let progressCanvas: ProgressCanvas | null = ProgressCanvasFactory.getInstance(); if (JThrowable.pending !== null) break;
                if (!jnn(progressCanvas).inProgress) { if (JThrowable.pending !== null) break;
                    jnn(progressCanvas).endFromInitialLazyLoadingComplete(); if (JThrowable.pending !== null) break;
                } if (JThrowable.pending !== null) break;
            } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
                let e: JException | null = changetype<JException | null>(JThrowable.take());
                this.setRunning(false); if (JThrowable.pending !== null) return;
                let commonStrings: CommonStrings | null = CommonStrings.getInstance(); if (JThrowable.pending !== null) return;
                logUtil!.put(commonStrings!.EXCEPTION, this, commonStrings!.RUN, e); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        }
}

