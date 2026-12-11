import type { Metadata } from "next";
import LegalPage, { CONTACT_URL, type LegalLang } from "@/components/app-legal/LegalPage";

export const metadata: Metadata = {
  title: "TypeMon — Privacy Policy",
  description: "TypeMon iPhone app privacy policy. Nothing is collected automatically; feedback and ranking data are sent only when you choose to.",
  alternates: { canonical: "https://type-mon.vercel.app/privacy" },
};

const LANGS: LegalLang[] = [
  {
    lang: "mn",
    label: "Монгол",
    title: "Нууцлалын бодлого",
    sections: [
      { heading: "Хамрах хүрээ", body: ["Энэ бодлого нь iPhone-ын TypeMon апп болон TypeMon гарт хамаарна."] },
      { heading: "Цуглуулдаг мэдээлэл", body: ["Бид ямар ч хувийн мэдээллийг автоматаар цуглуулдаггүй. Зар сурталчилгаа, хэрэглээг хянах хэрэгсэл байхгүй. Ранкд оролцохоос бусад үед бүртгэл байхгүй."] },
      { heading: "Ранк", body: ["Ранкд өөрөө оролцсон үед л таны сонгосон нэр, цаг тутамд бичсэн үсгийн тоо, нэргүй бүртгэлийн дугаар манай серверт очно. Юу бичсэн нь хэзээ ч илгээгдэхгүй. Цахим шуудан, нууц үг асуухгүй. \"Мэдэгдэх\"-ийг дарвал мэдэгдсэн нэр манай серверт очно."] },
      { heading: "Санал хүсэлт", body: ["Та санал хүсэлт илгээх үед л таны бичсэн агуулга, хүсвэл үлдээсэн цахим шуудангийн хаяг, аппын хувилбар, төхөөрөмжийн мэдээлэл бидэнд цахим шуудангаар очно. Үүнийг зөвхөн аппыг сайжруулах, танд хариулахад ашиглана."] },
      { heading: "Таны бичсэн зүйл", body: ["Гар нь интернэт ашигладаггүй бөгөөд \"Full Access\"-гүйгээр бүрэн ажиллана. Зөвхөн өөрийн зургийг гарын ард тавих, ранкд оролцох үед л \"Full Access\" хэрэгтэй. Зураг зөвхөн таны iPhone дотор хадгалагдана. Ранкд оролцсон үед гар бичсэн үсгийн тоог апп руу дамжуулахын тулд \"Full Access\" хэрэгтэй. Таны бичсэн үг зөвхөн таны iPhone дээр хувиргагдана. \"Миний үгс\" болон тохиргоо нь зөвхөн таны төхөөрөмж дотор хадгалагдана."] },
      { heading: "Гуравдагч этгээд", body: ["Мэдээллийг хэнд ч зардаггүй. Ранкийн мэдээлэл Supabase-ийн серверт хадгалагдана."] },
      { heading: "Устгах", body: ["Аппыг устгавал төхөөрөмж дээрх бүх өгөгдөл хамт устна. Апп доторх \"Ранкаас гарах\"-ыг дарвал сервер дээрх нэр, тоо устна."] },
      { heading: "Холбоо барих", body: [CONTACT_URL] },
    ],
  },
  {
    lang: "en",
    label: "English",
    title: "Privacy Policy",
    sections: [
      { heading: "Scope", body: ["This policy covers the TypeMon iPhone app and the TypeMon keyboard."] },
      { heading: "Data we collect", body: ["Nothing is collected automatically. There is no advertising and no analytics or tracking, and no account unless you join the ranking."] },
      { heading: "Ranking", body: ["Only if you choose to join the ranking, the name you pick, the number of characters you typed in each hour and an anonymous account id are sent to our server. What you typed is never sent. We do not ask for an email address or a password. If you report a name (\"Мэдэгдэх\"), that report is sent to our server."] },
      { heading: "Feedback", body: ["Only when you send feedback, your message, an optional email address, the app version and device info are emailed to us. We use them only to improve the app and to reply to you."] },
      { heading: "What you type", body: ["The keyboard never uses the internet and works fully without Full Access. Full Access is needed only if you put your own photo behind the keys or join the ranking. The photo stays on your iPhone; for the ranking the keyboard passes only its count of characters to the app. Conversion happens only on your iPhone. Your word list (\"Миний үгс\") and settings are stored only on your device."] },
      { heading: "Third parties", body: ["We do not sell any data. Ranking data is stored on servers run by Supabase."] },
      { heading: "Deleting data", body: ["Deleting the app removes all of its data from your device. \"Ранкаас гарах\" (leave the ranking) in the app deletes your name and counts from the server."] },
      { heading: "Contact", body: [CONTACT_URL] },
    ],
  },
  {
    lang: "ja",
    label: "日本語",
    title: "プライバシーポリシー",
    sections: [
      { heading: "対象", body: ["iPhone アプリ TypeMon と TypeMon キーボードが対象です。"] },
      { heading: "集める情報", body: ["自動で集める個人情報はありません。広告、利用状況の解析・追跡はありません。ランキングに参加しない限り、アカウントもありません。"] },
      { heading: "ランキング", body: ["自分でランキングに参加したときだけ、決めた名前、1 時間ごとに打った文字数、匿名アカウントの ID がサーバーに送られます。打った内容は送りません。メールアドレスやパスワードは求めません。名前を通報 (「Мэдэгдэх」) すると、その通報がサーバーに送られます。"] },
      { heading: "Feedback", body: ["Feedback を送ったときだけ、書いた文章、任意のメールアドレス、アプリの版、端末の情報がメールで届きます。アプリの改善と返信のためだけに使います。"] },
      { heading: "入力した文字", body: ["キーボードはインターネットを使わず、「フルアクセス」なしで全部使えます。「フルアクセス」が要るのは、自分の写真をキーボードの背景にするときと、ランキングに参加したときだけです。写真は iPhone の中だけに置き、ランキングではキーボードが数えた文字数だけをアプリに渡します。変換は iPhone の中だけで行います。「Миний үгс」(自分の辞書) と設定は端末の中だけに保存します。"] },
      { heading: "第三者への提供", body: ["データを売りません。ランキングのデータは Supabase のサーバーに保存します。"] },
      { heading: "削除", body: ["アプリを削除すると、端末のデータもすべて消えます。アプリの「Ранкаас гарах」(ランキングをやめる) を押すと、サーバーの名前と文字数が消えます。"] },
      { heading: "お問い合わせ", body: [CONTACT_URL] },
    ],
  },
];

export default function PrivacyPage() {
  return <LegalPage subtitle="Privacy" langs={LANGS} updated="2026-12-10" />;
}
