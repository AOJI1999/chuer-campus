using System;
using System.IO;
using System.Reflection;
using System.Diagnostics;
using System.Windows.Forms;

[assembly: AssemblyTitle("CHUer")]
[assembly: AssemblyDescription("CHUer 校园导航")]
[assembly: AssemblyProduct("CHUer")]
[assembly: AssemblyVersion("1.0.0.0")]

internal static class Launcher
{
    internal static string PreparePage(string localData)
    {
        string folder = Path.Combine(localData, "CHUer", "CampusNavigation");
        Directory.CreateDirectory(folder);
        string page = Path.Combine(folder, "index.html");
        using (Stream source = typeof(Launcher).Assembly.GetManifestResourceStream("CHUer.index.html"))
        {
            if (source == null) throw new InvalidDataException("未找到内置网页。");
            using (FileStream output = new FileStream(page, FileMode.Create, FileAccess.Write, FileShare.Read))
                source.CopyTo(output);
        }
        return page;
    }

    [STAThread]
    private static void Main()
    {
        try
        {
            string page = PreparePage(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData));
            Process.Start(new ProcessStartInfo(page) { UseShellExecute = true });
        }
        catch (Exception error)
        {
            MessageBox.Show("无法打开校园导航。请检查本地文件权限及默认浏览器，或使用网页版。\n\n" + error.Message,
                "CHUer", MessageBoxButtons.OK, MessageBoxIcon.Warning);
        }
    }
}
