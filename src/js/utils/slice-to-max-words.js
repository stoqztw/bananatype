export default function sliceToMaxWords(text, maxSize) {
	return text.split(" ").slice(0, maxSize).join(" ");
}
