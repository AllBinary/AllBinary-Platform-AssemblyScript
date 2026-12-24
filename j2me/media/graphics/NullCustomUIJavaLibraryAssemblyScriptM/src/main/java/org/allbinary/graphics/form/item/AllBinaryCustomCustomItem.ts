// Generated Code Do Not Modify
// package org.allbinary.graphics.form.item
// import javax.microedition.lcdui.Graphics
// import org.allbinary.graphics.color.BasicColor
// import org.allbinary.graphics.font.MyFontProcessor
// import org.allbinary.graphics.font.UpdateMyFontInterface
// import org.allbinary.graphics.font.UpdateMyFontProcessor

@global export class AllBinaryCustomCustomItem extends ABCustomItem implements UpdateMyFontInterface {

    jclassName(): string {
        return "org.allbinary.graphics.form.item.AllBinaryCustomCustomItem";
    }
    updateMyFontProcessor: MyFontProcessor | null = null;
    myFontProcessor: MyFontProcessor | null = null;

    jfields_AllBinaryCustomCustomItem(): void {
    this.updateMyFontProcessor = new UpdateMyFontProcessor().jinit_UpdateMyFontProcessor_1(this);
    this.myFontProcessor = this.updateMyFontProcessor;
    }
    

    jinit_AllBinaryCustomCustomItem_3(label: string | null, backgroundBasicColor: BasicColor | null, foregroundBasicColor: BasicColor | null): AllBinaryCustomCustomItem {
        if (JThrowable.pending !== null) return this;
        super.jinit_ABCustomItem_3(label, backgroundBasicColor, foregroundBasicColor);
        this.jfields_AllBinaryCustomCustomItem();
        return this;
    }
    

    updateMeasurement(graphics: Graphics | null): void {
    }
}

