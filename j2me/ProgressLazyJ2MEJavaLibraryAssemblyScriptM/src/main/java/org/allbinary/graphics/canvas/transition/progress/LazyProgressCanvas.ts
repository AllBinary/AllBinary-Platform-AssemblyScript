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
        super.jinit_ProgressCanvas_3(title, backgroundBasicColor, foregroundBasicColor);
        return this;
    }
    

    start(): void {
        super.start(); if (JThrowable.pending !== null) return;
        this.hasPainted = false;
    }
    

    end(): void {
        do {
            this.logUtil!.putF(this.commonStrings!.START, this, this.commonStrings!.END_METHOD_NAME); if (JThrowable.pending !== null) break;
            this.endActual(); if (JThrowable.pending !== null) break;
            this.paintable = this.GAUGE_PAINTABLE;
            ImageCacheFactory.getInstance()!.runTask(); if (JThrowable.pending !== null) break;
            ImageCacheFactory.getInstance()!.progressEnded(); if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            this.logUtil!.putF(this.commonStrings!.EXCEPTION, this, this.commonStrings!.END_METHOD_NAME); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    inGame(): void {
        this.inGameProcessor = Processor.getInstance(); if (JThrowable.pending !== null) return;
    }
    

    endFromInitialLazyLoadingComplete(): void {
        super.endFromInitialLazyLoadingComplete(); if (JThrowable.pending !== null) return;
        this.paintable = NullPaintable.getInstance(); if (JThrowable.pending !== null) return;
    }
    

    endIfPaintedSinceStart(): void {
        if (changetype<Object | null>(this.paintable) == changetype<Object | null>(this.GAUGE_PAINTABLE) && this.hasPainted) {
            this.endFromInitialLazyLoadingComplete(); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
}

