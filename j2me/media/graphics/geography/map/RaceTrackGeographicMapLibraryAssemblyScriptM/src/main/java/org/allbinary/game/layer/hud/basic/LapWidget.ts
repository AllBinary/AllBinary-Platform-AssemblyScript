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
// package org.allbinary.game.layer.hud.basic
// import javax.microedition.lcdui.Graphics
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.logic.string.StringUtil
// import org.allbinary.game.graphics.hud.BasicHud
// import org.allbinary.game.layer.hud.LapInfo
// import org.allbinary.graphics.color.BasicColor

@global export class LapWidget extends BasicHud {

    jclassName(): string {
        return "org.allbinary.game.layer.hud.basic.LapWidget";
    }
    LAP_STR: string | null = null;
    OF_STR: string | null = null;
    string: string | null = null;

    jfields_LapWidget(): void {
    this.LAP_STR = "Lap ";
    this.OF_STR = " of ";
    this.string = jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING;
    }
    

    jinit_LapWidget_3(location: i32, direction: i32, basicColor: BasicColor | null): LapWidget {
        if (JThrowable.pending !== null) return this;
        super.jinit_BasicHud_4(location, direction, 2, basicColor);
        this.jfields_LapWidget();
        this.updateMaxHeight = 15;
        this.updateMaxWidth = 40;
        return this;
    }
    

    update(lapInfo: LapInfo | null): void {
        if (JThrowable.pending !== null) return;
        let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return;
        stringBuffer!.delete_(0, stringBuffer!.length()); if (JThrowable.pending !== null) return;
        stringBuffer!.append(this.LAP_STR); if (JThrowable.pending !== null) return;
        stringBuffer!.appendint(lapInfo!.getCurrentLap()); if (JThrowable.pending !== null) return;
        stringBuffer!.append(this.OF_STR); if (JThrowable.pending !== null) return;
        stringBuffer!.appendint(lapInfo!.getTotalLaps()); if (JThrowable.pending !== null) return;
        { const jt = JObject.jtoString(stringBuffer); if (JThrowable.pending !== null) return; this.string = jt; }; if (JThrowable.pending !== null) return;
    }
    

    paint(graphics: Graphics | null): void {
        if (JThrowable.pending !== null) return;
        super.paintString(graphics, this.string); if (JThrowable.pending !== null) return;
    }
}

