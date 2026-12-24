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
// package org.allbinary.graphics.canvas.transition.progress
// import org.allbinary.canvas.Processor
// import org.allbinary.graphics.color.BasicColor
// import org.allbinary.graphics.paint.NullPaintable
// import org.allbinary.image.ImageCacheFactory

@global export class LazyProgressCanvas extends ProgressCanvas {

    jclassName(): string {
        return "org.allbinary.graphics.canvas.transition.progress.LazyProgressCanvas";
    }
    

    jinit_LazyProgressCanvas_3(title: string | null, backgroundBasicColor: BasicColor | null, foregroundBasicColor: BasicColor | null): LazyProgressCanvas {
        if (JThrowable.pending !== null) return this;
        super.jinit_ProgressCanvas_3(title, backgroundBasicColor, foregroundBasicColor);
        return this;
    }
    

    start(): void {
        if (JThrowable.pending !== null) return;
        super.start(); if (JThrowable.pending !== null) return;
        this.hasPainted = false;
    }
    

    end(): void {
        if (JThrowable.pending !== null) return;
        do {
            jnn(this.logUtil).putF(jnn(this.commonStrings).START, this, jnn(this.commonStrings).END_METHOD_NAME); if (JThrowable.pending !== null) break;
            this.endActual(); if (JThrowable.pending !== null) break;
            this.paintable = this.GAUGE_PAINTABLE;
            jnn(ImageCacheFactory.getInstance()).runTask(); if (JThrowable.pending !== null) break;
            jnn(ImageCacheFactory.getInstance()).progressEnded(); if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            this.logUtil!.putF(this.commonStrings!.EXCEPTION, this, this.commonStrings!.END_METHOD_NAME); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    inGame(): void {
        if (JThrowable.pending !== null) return;
        { const jt = Processor.getInstance(); if (JThrowable.pending !== null) return; this.inGameProcessor = jt; }; if (JThrowable.pending !== null) return;
    }
    

    endFromInitialLazyLoadingComplete(): void {
        if (JThrowable.pending !== null) return;
        super.endFromInitialLazyLoadingComplete(); if (JThrowable.pending !== null) return;
        { const jt = NullPaintable.getInstance(); if (JThrowable.pending !== null) return; this.paintable = jt; }; if (JThrowable.pending !== null) return;
    }
    

    endIfPaintedSinceStart(): void {
        if (JThrowable.pending !== null) return;
        if (changetype<Object | null>(this.paintable) == changetype<Object | null>(this.GAUGE_PAINTABLE) && this.hasPainted) {
            this.endFromInitialLazyLoadingComplete(); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
}

